import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// In local dev, serve /api/chat with the same handler Vercel runs in production.
function devApi() {
  return {
    name: 'dev-api',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res) => {
        const mod = await server.ssrLoadModule('/api/chat.js')
        return mod.default(req, res)
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  // Put ANTHROPIC_API_KEY in .env.local for local testing (never commit it).
  const env = loadEnv(mode, process.cwd(), '')
  if (env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_API_KEY) process.env.ANTHROPIC_API_KEY = env.ANTHROPIC_API_KEY
  return {
    plugins: [react(), devApi()],
    server: { port: 5173 },
  }
})
