// Vercel serverless function: POST /api/chat
// Streams the assistant's reply back as plain text.
// Requires the ANTHROPIC_API_KEY environment variable (set it in Vercel → Settings → Environment Variables).
import Anthropic from '@anthropic-ai/sdk'
import { SYSTEM_PROMPT } from './_prompt.js'

const MODEL = 'claude-opus-5-5'
const MAX_MESSAGES = 20 // conversation turns kept
const MAX_CHARS = 1500 // per message
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 30 } // per IP, per server instance

let client
const hits = new Map()

function rateLimited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_LIMIT.windowMs)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > RATE_LIMIT.max
}

async function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body // Vercel parses JSON bodies
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
}

function sendError(res, status, code) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify({ error: code }))
}

// Keep only well-formed, alternating user/assistant text turns that start with the user.
function cleanMessages(input) {
  if (!Array.isArray(input)) return null
  const msgs = input
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .slice(-MAX_MESSAGES)
  while (msgs.length && msgs[0].role !== 'user') msgs.shift()
  const alternating = msgs.filter((m, i) => i === 0 || m.role !== msgs[i - 1].role)
  if (!alternating.length || alternating[alternating.length - 1].role !== 'user') return null
  return alternating
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return sendError(res, 405, 'method_not_allowed')
  }

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim()
  if (rateLimited(ip)) return sendError(res, 429, 'rate_limited')

  let body
  try {
    body = await readJson(req)
  } catch {
    return sendError(res, 400, 'invalid_json')
  }
  const messages = cleanMessages(body.messages)
  if (!messages) return sendError(res, 400, 'invalid_messages')
  const lang = body.lang === 'ar' ? 'Arabic' : 'French'

  if (!process.env.ANTHROPIC_API_KEY) return sendError(res, 503, 'not_configured')
  client ??= new Anthropic()

  const stream = client.beta.messages.stream({
    model: MODEL,
    max_tokens: 2048,
    output_config: { effort: 'low' }, // short customer-service replies
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default', // if a reply is declined, the API retries on a fallback model
    system: [
      { type: 'text', text: SYSTEM_PROMPT, cache_control: { type: 'ephemeral' } },
      { type: 'text', text: `The visitor is browsing the ${lang} version of the website.` },
    ],
    messages,
  })
  req.on('close', () => stream.abort())

  let started = false
  let wroteText = false
  try {
    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        if (!started) {
          res.statusCode = 200
          res.setHeader('Content-Type', 'text/plain; charset=utf-8')
          res.setHeader('Cache-Control', 'no-store')
          started = true
        }
        res.write(event.delta.text)
        wroteText = true
      }
    }
    const final = await stream.finalMessage()
    if (!wroteText) {
      // e.g. stop_reason "refusal" with no text: let the widget show its fallback message
      return sendError(res, 502, final.stop_reason === 'refusal' ? 'refused' : 'empty_reply')
    }
    res.end()
  } catch (err) {
    if (stream.aborted || req.destroyed) return
    console.error('[chat]', err?.status, err?.message)
    if (started) return res.end() // partial reply already sent
    if (err instanceof Anthropic.RateLimitError) return sendError(res, 429, 'upstream_busy')
    if (err instanceof Anthropic.AuthenticationError) return sendError(res, 503, 'not_configured')
    return sendError(res, 502, 'upstream_error')
  }
}
