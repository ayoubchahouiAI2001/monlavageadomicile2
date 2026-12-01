import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Tag,
  Car,
  SprayCan,
  Sparkles,
  Shield,
  Gem,
  BadgeCheck,
  Building2,
  Receipt,
  MousePointerClick,
  Gift,
  Droplets,
  Zap,
  Wind,
  FlaskConical,
  Disc3,
  Crown,
  Store,
  PhoneCall,
  Lock,
  MessageCircle,
  ChevronDown,
  Menu,
  X,
  Upload,
  Languages,
  FileText,
} from 'lucide-react'
import {
  useLang,
  BRAND,
  PHONE_DISPLAY,
  PHONE_TEL,
  WHATSAPP_URL,
  EMAIL,
  INSTAGRAM_URL,
  FACEBOOK_URL,
} from './i18n.jsx'

gsap.registerPlugin(ScrollTrigger)

const U = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

const IMG = {
  hero: U('1520340356584-f9917d1eea6f', 2400),
  welcome: U('1597007066704-67bf2068d5b2', 1200),
  services: [U('1552930294-6b595f4c2974', 1200), U('1619405399517-d7fce0f13302', 1200)],
  steps: [
    U('1512941937669-90a1b58e7e9c', 1200),
    U('1607860108855-64acf2078ed9', 1200),
    U('1563720223185-11003d516935', 1200),
  ],
  emergency: U('1609521263047-f8f205293f24', 1600),
}

const SERVICE_ICONS = [SprayCan, Sparkles]
const WHY_ICONS = [Gem, BadgeCheck, Building2, Receipt, MousePointerClick, Gift]
const GEAR_ICONS = [Droplets, Zap, Wind, FlaskConical, Sparkles, Shield, SprayCan, Wind]

/* ----------------------------------------------------------------
   Quote modal context
---------------------------------------------------------------- */
const QuoteCtx = createContext({ openQuote: () => {} })
const useQuote = () => useContext(QuoteCtx)

/* Brand icons (lucide no longer ships logos) */
function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}
function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v7h4v-7h3l1-4h-4V9c0-.6.4-1 1-1z" />
    </svg>
  )
}

function Socials({ className = '' }) {
  const cls = 'h-9 w-9 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:text-deep hover:bg-primary hover:border-primary transition'
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={cls}>
        <FacebookIcon className="h-4 w-4" />
      </a>
      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={cls}>
        <InstagramIcon className="h-4 w-4" />
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={cls}>
        <MessageCircle className="h-4 w-4" />
      </a>
    </div>
  )
}

/* Brand lockup */
function Logo({ light = true, size = 'md' }) {
  const box = size === 'lg' ? 'h-11 w-11' : 'h-9 w-9'
  return (
    <span className="flex items-center gap-2.5 group">
      <span className={`relative flex ${box} items-center justify-center rounded-xl bg-primary shrink-0 shadow-lg shadow-primary/30`}>
        <Car className="h-5 w-5 text-deep" strokeWidth={2.4} />
        <Sparkles className="absolute -top-1.5 -end-1.5 h-3.5 w-3.5 text-accent" strokeWidth={2.5} />
      </span>
      <span dir="ltr" className="flex flex-col leading-none">
        <span className={`font-display font-extrabold tracking-tight ${size === 'lg' ? 'text-xl' : 'text-[15px] sm:text-lg'} ${light ? 'text-white' : 'text-ink'}`}>
          monlavage<span className="text-primary">adomicile</span>
        </span>
        <span className={`font-mono text-[8px] uppercase tracking-[0.35em] mt-1 ${light ? 'text-white/45' : 'text-muted'}`}>auto detailing</span>
      </span>
    </span>
  )
}

function LangButton() {
  const { t, toggle } = useLang()
  return (
    <button
      onClick={toggle}
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold border border-white/20 text-white hover:border-primary hover:text-primary transition"
      aria-label="Changer de langue / تغيير اللغة"
    >
      <Languages className="h-4 w-4" />
      {t.langSwitch}
    </button>
  )
}

/* ----------------------------------------------------------------
   Top bar (phone + estimate + hours + socials), scrolls away
---------------------------------------------------------------- */
function TopBar() {
  const { t } = useLang()
  const { openQuote } = useQuote()
  return (
    <div className="absolute top-0 inset-x-0 z-40 border-b border-white/10 bg-deep/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-11 flex items-center justify-between gap-4 text-[13px]">
        <div className="flex items-center gap-5 text-white/75 min-w-0">
          <a href={`tel:${PHONE_TEL}`} className="inline-flex items-center gap-2 hover:text-primary transition">
            <Phone className="h-3.5 w-3.5 text-primary" />
            <span className="ltr-nums font-medium">{PHONE_DISPLAY}</span>
          </a>
          <span className="hidden md:inline-flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 text-primary" />
            {t.topbar.hours}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => openQuote()} className="hidden sm:inline-flex items-center gap-2 text-white/75 hover:text-primary transition">
            <FileText className="h-3.5 w-3.5 text-primary" />
            {t.topbar.estimate}
          </button>
          <div className="hidden sm:flex items-center gap-3 text-white/60">
            <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-primary transition"><FacebookIcon className="h-3.5 w-3.5" /></a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-primary transition"><InstagramIcon className="h-3.5 w-3.5" /></a>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Navbar — pill, glass on scroll, services dropdown
---------------------------------------------------------------- */
function Navbar() {
  const { t } = useLang()
  const { openQuote } = useQuote()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dd, setDd] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <nav
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 rounded-full px-4 sm:px-6 py-2.5 w-[calc(100%-2rem)] max-w-6xl ${
          scrolled ? 'top-4 glass-graphite shadow-2xl shadow-black/40' : 'top-14 bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#accueil" aria-label={BRAND}>
            <Logo />
          </a>

          <div className="hidden lg:flex items-center gap-7">
            {t.nav.map((link) =>
              link.dropdown ? (
                <div key={link.href} className="relative" onMouseEnter={() => setDd(true)} onMouseLeave={() => setDd(false)}>
                  <a href={link.href} className="inline-flex items-center gap-1 text-sm font-medium text-white/80 hover:text-primary transition-colors">
                    {link.label}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${dd ? 'rotate-180' : ''}`} />
                  </a>
                  <div className={`absolute top-full start-1/2 -translate-x-1/2 rtl:translate-x-1/2 pt-4 transition-all duration-300 ${dd ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'}`}>
                    <div className="glass-graphite rounded-3xl p-2 w-72 shadow-2xl shadow-black/50">
                      {t.services.items.map((s, i) => {
                        const Icon = SERVICE_ICONS[i]
                        return (
                          <button
                            key={i}
                            onClick={() => {
                              setDd(false)
                              openQuote(i)
                            }}
                            className="w-full flex items-center gap-3 rounded-2xl px-3 py-2.5 text-start text-sm text-white/80 hover:bg-white/[0.06] hover:text-white transition group"
                          >
                            <span className="h-8 w-8 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center group-hover:bg-primary transition">
                              <Icon className="h-4 w-4 text-primary group-hover:text-deep" />
                            </span>
                            <span className="flex-1">{s.title}</span>
                            <span className="font-mono text-xs text-primary" dir="auto">
                              {s.price} {t.services.currency}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <a key={link.href} href={link.href} className="text-sm font-medium text-white/80 hover:text-primary lift-on-hover transition-colors">
                  {link.label}
                </a>
              )
            )}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <LangButton />
            <button
              onClick={() => openQuote()}
              className="magnetic-btn inline-flex items-center gap-1.5 bg-primary text-deep px-4 py-2 rounded-full text-sm font-bold shadow-lg shadow-primary/30"
            >
              {t.cta}
              <ArrowUpRight className="h-4 w-4 flip-rtl" strokeWidth={2.5} />
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-1">
            <LangButton />
            <button onClick={() => setOpen(true)} className="p-2 rounded-full text-white" aria-label={t.menuOpen}>
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`fixed inset-0 z-[60] transition-all duration-500 lg:hidden ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-deep/80 backdrop-blur-2xl" onClick={() => setOpen(false)} />
        <div className={`absolute top-0 inset-x-0 bg-graphite border-b border-white/10 rounded-b-5xl px-6 pt-8 pb-10 transition-transform duration-500 max-h-[100dvh] overflow-y-auto ${open ? 'translate-y-0' : '-translate-y-full'}`}>
          <div className="flex items-center justify-between mb-8">
            <Logo />
            <button onClick={() => setOpen(false)} className="p-2 rounded-full bg-white/10 text-white" aria-label={t.menuClose}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-col">
            {t.nav.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="font-display text-3xl font-semibold text-white py-3 border-b border-white/10">
                {link.label}
              </a>
            ))}
          </div>
          <button
            onClick={() => {
              setOpen(false)
              openQuote()
            }}
            className="mt-8 magnetic-btn flex items-center justify-center gap-2 bg-primary text-deep px-6 py-4 rounded-full font-bold w-full"
          >
            {t.cta}
            <ArrowUpRight className="h-4 w-4 flip-rtl" />
          </button>
          <a href={`tel:${PHONE_TEL}`} className="mt-3 flex items-center justify-center gap-2 border border-white/15 text-white px-6 py-4 rounded-full font-medium w-full">
            <Phone className="h-4 w-4 text-primary" />
            <span className="ltr-nums">{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </>
  )
}

/* ----------------------------------------------------------------
   Hero
---------------------------------------------------------------- */
function Hero() {
  const { t } = useLang()
  const { openQuote } = useQuote()
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-img', { scale: 1.12, duration: 2.4, ease: 'power2.out' })
      gsap.from('.hero-line-1', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.3 })
      gsap.from('.hero-line-2', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', delay: 0.5 })
      gsap.from('.hero-cta, .hero-meta', { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.8, stagger: 0.12 })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="accueil" ref={heroRef} className="relative min-h-[100dvh] w-full overflow-hidden bg-deep">
      <div className="absolute inset-0">
        <img src={IMG.hero} alt={t.hero.alt} className="hero-img w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-tr from-deep/95 via-deep/60 to-primary/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/30 to-transparent" />
      </div>

      {/* Floating amber sparks + foam, top-right */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { t: '24%', r: '16%', s: 12, d: '0s', k: 'spark' },
          { t: '52%', r: '9%', s: 8, d: '1.5s', k: 'dot' },
          { t: '36%', r: '27%', s: 6, d: '3s', k: 'foam' },
          { t: '19%', r: '7%', s: 16, d: '2.2s', k: 'foam' },
          { t: '64%', r: '21%', s: 10, d: '4s', k: 'spark' },
        ].map((p, i) =>
          p.k === 'spark' ? (
            <svg key={i} className="absolute animate-float" style={{ top: p.t, right: p.r, width: p.s, height: p.s, animationDelay: p.d }} viewBox="0 0 24 24">
              <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="#F5A524" fillOpacity="0.85" />
            </svg>
          ) : p.k === 'dot' ? (
            <span key={i} className="absolute rounded-full bg-primary/70 animate-float" style={{ top: p.t, right: p.r, width: p.s, height: p.s, animationDelay: p.d }} />
          ) : (
            <span key={i} className="absolute rounded-full border border-white/40 bg-white/10 animate-float" style={{ top: p.t, right: p.r, width: p.s, height: p.s, animationDelay: p.d }} />
          )
        )}
      </div>

      <div className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-center text-center">
        <div className="px-6 sm:px-10 lg:px-16 max-w-5xl pt-32 pb-20">
          <span className="hero-meta inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md px-3.5 py-1.5 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-primary animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-white/85">{t.hero.badge}</span>
          </span>

          <h1 className="font-display font-extrabold text-white leading-[0.95] tracking-tight uppercase">
            <span className="hero-line-1 block text-5xl sm:text-6xl md:text-7xl">{t.hero.line1}</span>
            <span className="hero-line-2 block font-serif italic normal-case font-medium text-primary text-6xl sm:text-8xl md:text-9xl mt-2" style={{ lineHeight: '0.98' }}>
              {t.hero.line2}
            </span>
          </h1>

          <p className="hero-meta font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-accent mt-8">{t.hero.kicker}</p>
          <p className="hero-meta mx-auto max-w-xl text-white/70 text-base sm:text-lg mt-5 leading-relaxed">
            {t.hero.sub}
            <span className="text-white">{t.hero.subStrong}</span>
          </p>

          <div className="hero-cta mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => openQuote()}
              className="magnetic-btn group inline-flex items-center justify-center gap-2 bg-primary text-deep font-bold px-8 py-4 rounded-full shadow-2xl shadow-primary/40 uppercase tracking-wide text-sm"
            >
              {t.cta}
              <ArrowRight className="h-4 w-4 flip-rtl transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lift-on-hover inline-flex items-center justify-center gap-2 bg-white/[0.07] backdrop-blur-md text-white border border-white/20 font-medium px-7 py-4 rounded-full"
            >
              <MessageCircle className="h-4 w-4 text-primary" />
              {t.hero.whatsapp} · <span className="ltr-nums">{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 end-6 sm:end-12 hidden md:flex flex-col items-center gap-2 text-white/50">
          <span className="font-mono uppercase text-[10px] tracking-[0.3em]">{t.hero.scroll}</span>
          <div className="h-8 w-px bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Reveal helpers
---------------------------------------------------------------- */
function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, visible]
}

const reveal = (visible, delay = 0, extra = '') => ({
  style: { transitionDelay: visible ? `${delay}ms` : '0ms' },
  className: `${extra} transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`,
})

/* ----------------------------------------------------------------
   Welcome / About
---------------------------------------------------------------- */
function Welcome() {
  const { t } = useLang()
  const w = t.welcome
  const [ref, visible] = useReveal()

  return (
    <section ref={ref} className="relative py-24 sm:py-36 px-6 sm:px-10 lg:px-16 bg-background overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div {...reveal(visible, 0, 'relative')}>
          <div className="relative rounded-6xl overflow-hidden aspect-[4/5] shadow-2xl shadow-ink/20">
            <img src={IMG.welcome} alt={w.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/60 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-6 end-4 sm:-end-6 bg-deep text-white rounded-4xl p-5 sm:p-6 shadow-2xl max-w-[15rem] border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Droplets className="h-5 w-5 text-primary" />
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <p className="font-display font-bold text-lg leading-tight">{w.years}</p>
            <p className="text-white/60 text-sm mt-1">{w.yearsText}</p>
          </div>
        </div>

        <div>
          <div {...reveal(visible, 100)}>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary-dark">{w.eyebrow}</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-3 leading-[1.02] tracking-tight" dir="ltr" style={{ textAlign: 'start' }}>
              monlavage<span className="text-primary-dark">adomicile</span>
            </h2>
          </div>
          <div {...reveal(visible, 200)}>
            <p className="font-display font-bold uppercase text-muted text-sm sm:text-base tracking-[0.2em] mt-8">{w.k1}</p>
            <p className="font-serif italic text-3xl sm:text-4xl text-ink mt-1">{w.k2}</p>
          </div>
          <div {...reveal(visible, 300)}>
            <div className="mt-8 space-y-5 text-muted text-[16px] leading-relaxed">
              {w.paras.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <div className="mt-10 flex items-center gap-4 border-t border-divider pt-6">
              <span className="h-12 w-12 rounded-full bg-deep flex items-center justify-center">
                <Crown className="h-5 w-5 text-primary" />
              </span>
              <div>
                <p className="font-serif italic text-2xl text-ink leading-none">{w.sign}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted mt-1.5">{w.signRole}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Services image tiles (samssteam-style grid)
---------------------------------------------------------------- */
function ServicesTiles() {
  const { t } = useLang()
  const { openQuote } = useQuote()
  const ref = useRef(null)
  const sv = t.services

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-tile', {
        scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08,
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="services" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-deep text-white overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-[0.12]" />
      <div className="absolute -top-24 -end-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-14 sm:mb-20">
          <span className="font-mono text-[11px] uppercase letter-wide text-primary">{sv.spaced}</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl mt-5 leading-[1.05] tracking-tight">
            {sv.h1}
            <span className="block font-serif italic font-medium text-primary">{sv.h2}</span>
          </h2>
          <p className="text-white/55 max-w-xl mx-auto mt-6 text-base leading-relaxed">{sv.intro}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {sv.items.map((s, i) => {
            const Icon = SERVICE_ICONS[i]
            const featured = i === 1
            return (
              <article
                key={i}
                className={`svc-tile group relative flex flex-col rounded-5xl overflow-hidden border transition-colors duration-500 ${
                  featured ? 'bg-graphite-2 border-primary/60 shadow-2xl shadow-primary/10' : 'bg-graphite border-white/10 hover:border-primary/40'
                }`}
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <img src={IMG.services[i]} alt={s.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite via-deep/20 to-transparent" />
                  <div className="absolute top-5 inset-x-5 flex items-start justify-between">
                    <span className="h-11 w-11 rounded-2xl bg-deep/60 backdrop-blur-md border border-white/15 flex items-center justify-center">
                      <Icon className="h-5 w-5 text-primary" />
                    </span>
                    {featured && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-deep bg-primary px-3 py-1.5 rounded-full shadow-lg">{sv.popular}</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-7 sm:p-9 pt-2 sm:pt-3">
                  <div className="flex items-end justify-between gap-4 flex-wrap">
                    <h3 className="font-display font-bold text-3xl sm:text-4xl leading-tight">{s.title}</h3>
                    <p className="flex items-baseline gap-2 text-primary">
                      <span className="font-display font-extrabold text-5xl sm:text-6xl leading-none tabular-nums" dir="ltr">{s.price}</span>
                      <span className="font-serif italic text-2xl sm:text-3xl">{sv.currency}</span>
                    </p>
                  </div>
                  <p className="text-white/65 text-[15px] leading-relaxed mt-4">{s.text}</p>

                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-7">
                    {s.includes.map((line, j) => (
                      <li key={j} className="flex items-start gap-3 text-white/80 text-[15px]">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                        {line}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => openQuote(i)}
                    className={`mt-9 magnetic-btn inline-flex items-center justify-center gap-2 font-bold px-7 py-4 rounded-full w-full transition-colors ${
                      featured ? 'bg-primary text-deep shadow-xl shadow-primary/30' : 'border border-primary/60 text-primary hover:bg-primary hover:text-deep'
                    }`}
                  >
                    {sv.quote}
                    <ArrowRight className="h-4 w-4 flip-rtl" />
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Feature 1 — Formula shuffler
---------------------------------------------------------------- */
function FormulaShuffler() {
  const { t, rtl } = useLang()
  const [order, setOrder] = useState([0, 1, 2])

  useEffect(() => {
    const interval = setInterval(() => {
      setOrder((prev) => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const items = t.features.shuffler

  return (
    <div className="relative h-44 w-full">
      {order.map((itemIdx, offset) => {
        const item = items[itemIdx]
        return (
          <div
            key={itemIdx}
            style={{
              transform: `translate(${(rtl ? -1 : 1) * offset * 14}px, ${offset * 14}px) scale(${1 - offset * 0.05})`,
              zIndex: 3 - offset,
              opacity: 1 - offset * 0.25,
              transition: 'transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease',
            }}
            className="absolute inset-0 bg-white border border-divider rounded-3xl p-5 shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/15 px-2 py-1 rounded-full">{item.tag}</span>
              <span className="font-mono text-xs text-muted inline-flex items-center gap-1">
                <Tag className="h-3 w-3" />
                {item.meta}
              </span>
            </div>
            <div className="mt-4 font-display text-lg font-semibold text-ink leading-tight">{item.label}</div>
            <div className="mt-3 flex items-center gap-1.5">
              {Array.from({ length: 24 }).map((_, idx) => (
                <span key={idx} className="h-1 w-1 rounded-full" style={{ background: idx < 24 - offset * 6 ? (idx % 5 === 0 ? '#141518' : '#F5A524') : '#E4E1DA' }} />
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature 2 — Signature animation: amber foam & rinse on a graphite hood
---------------------------------------------------------------- */
function WashBay() {
  const { t } = useLang()
  const [statusIdx, setStatusIdx] = useState(0)
  const [count, setCount] = useState(12)
  const statuses = t.features.wash.statuses

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIdx((idx) => {
        const next = (idx + 1) % 4
        if (next === 3) setCount((c) => c + 1)
        return next
      })
    }, 2300)
    return () => clearInterval(interval)
  }, [])

  const particles = [
    { left: '14%', delay: '0.0s', dur: '2.6s', size: 15, kind: 'd' },
    { left: '24%', delay: '1.3s', dur: '3.2s', size: 12, kind: 'b' },
    { left: '36%', delay: '0.6s', dur: '2.8s', size: 17, kind: 'd' },
    { left: '49%', delay: '1.8s', dur: '3.4s', size: 14, kind: 'b' },
    { left: '61%', delay: '0.9s', dur: '3.0s', size: 16, kind: 'd' },
    { left: '73%', delay: '2.0s', dur: '3.3s', size: 11, kind: 'b' },
    { left: '86%', delay: '0.4s', dur: '2.9s', size: 15, kind: 'd' },
  ]
  const sparkles = [
    { left: '30%', delay: '0.2s' },
    { left: '55%', delay: '1.0s' },
    { left: '78%', delay: '1.8s' },
  ]

  const status = statuses[statusIdx]
  const toneText = status.tone === 'emerald' ? 'text-emerald-400' : status.tone === 'accent' ? 'text-accent' : 'text-primary'
  const toneDot = status.tone === 'emerald' ? 'bg-emerald-400' : status.tone === 'accent' ? 'bg-accent' : 'bg-primary'

  return (
    <div className="relative h-44 w-full rounded-3xl overflow-hidden border border-white/10" style={{ background: 'linear-gradient(180deg, #24272C 0%, #1A1C20 65%, #0E0F11 100%)' }} dir="ltr">
      <div className="absolute -top-8 -left-6 h-20 w-32 rounded-full bg-primary/15 blur-2xl" />
      <div className="absolute top-2 right-10 h-14 w-24 rounded-full bg-white/5 blur-xl" />

      <div className="absolute top-3 left-4 right-4 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <SprayCan className="h-3.5 w-3.5 text-primary" strokeWidth={2.2} />
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary" dir="auto">{t.features.wash.header}</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="font-display font-bold text-sm text-white tabular-nums">{String(count).padStart(2, '0')}</span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-white/50">{t.features.wash.today}</span>
        </div>
      </div>

      {/* Spray rail */}
      <svg className="absolute left-3 right-3 top-9 h-5" viewBox="0 0 400 20" preserveAspectRatio="none">
        <rect x="0" y="5" width="400" height="7" rx="3.5" fill="#F5A524" fillOpacity="0.18" />
        <rect x="0" y="6" width="400" height="2" fill="#F5A524" fillOpacity="0.4" />
        <rect x="0" y="3" width="6" height="11" rx="1.5" fill="#B8750A" />
        <rect x="394" y="3" width="6" height="11" rx="1.5" fill="#B8750A" />
        {[56, 96, 144, 196, 244, 292, 344].map((x) => (
          <g key={x}>
            <path d={`M${x - 4} 12 L${x + 4} 12 L${x + 2} 18 L${x - 2} 18 Z`} fill="#B8750A" />
            <circle cx={x} cy="8.5" r="1.6" fill="#FFD98A" />
          </g>
        ))}
      </svg>

      <div className="absolute inset-x-0 top-14 bottom-11 overflow-hidden">
        {particles.map((p, i) =>
          p.kind === 'd' ? (
            <svg
              key={i}
              className="absolute top-0"
              style={{
                left: p.left,
                width: `${p.size}px`,
                height: `${Math.round(p.size * 1.5)}px`,
                animation: `rain-fall ${p.dur} cubic-bezier(0.55,0.05,0.7,0.45) ${p.delay} infinite`,
                filter: 'drop-shadow(0 1px 3px rgba(245,165,36,0.45))',
              }}
              viewBox="0 0 24 36"
            >
              <defs>
                <linearGradient id={`wdrop-${i}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFE7B3" />
                  <stop offset="50%" stopColor="#F5A524" />
                  <stop offset="100%" stopColor="#B8750A" />
                </linearGradient>
              </defs>
              <path d="M12 2 C 9 9, 4 17, 4 24 a 8 8 0 0 0 16 0 C 20 17, 15 9, 12 2 Z" fill={`url(#wdrop-${i})`} />
              <ellipse cx="9" cy="22" rx="2" ry="3.5" fill="white" fillOpacity="0.55" />
            </svg>
          ) : (
            <svg key={i} className="absolute top-0" style={{ left: p.left, width: `${p.size}px`, height: `${p.size}px`, animation: `foam-fall ${p.dur} ease-in ${p.delay} infinite` }} viewBox="0 0 24 24">
              <defs>
                <radialGradient id={`foam-${i}`} cx="35%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="70%" stopColor="#FFF3D6" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#F5A524" stopOpacity="0.3" />
                </radialGradient>
              </defs>
              <circle cx="12" cy="12" r="10" fill={`url(#foam-${i})`} stroke="#FFD98A" strokeOpacity="0.6" strokeWidth="1" />
              <circle cx="8.5" cy="8" r="2.4" fill="white" />
              <circle cx="15" cy="15.5" r="1" fill="white" fillOpacity="0.8" />
            </svg>
          )
        )}
      </div>

      {/* Car hood line */}
      <svg className="absolute bottom-8 left-3 right-3 h-5" viewBox="0 0 400 20" preserveAspectRatio="none">
        <defs>
          <linearGradient id="roof" x1="0" x2="1">
            <stop offset="0%" stopColor="#F5A524" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#F5A524" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#F5A524" stopOpacity="0.15" />
          </linearGradient>
        </defs>
        <path d="M0 18 L60 18 Q 100 18 130 6 Q 150 1 200 1 Q 255 1 280 7 Q 310 18 340 18 L400 18" fill="none" stroke="url(#roof)" strokeWidth="2" />
        <path d="M150 6 Q 200 3 250 6" fill="none" stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="1.4" strokeLinecap="round" style={{ animation: 'shine-sweep 2.6s ease-in-out infinite' }} />
      </svg>

      <div className="absolute bottom-[38px] left-3 right-3 h-3">
        {sparkles.map((s, i) => (
          <svg key={i} className="absolute top-0" style={{ left: s.left, width: '10px', height: '10px', animation: `rain-ripple 2.4s ease-out ${s.delay} infinite` }} viewBox="0 0 24 24">
            <path d="M12 0 L14 10 L24 12 L14 14 L12 24 L10 14 L0 12 L10 10 Z" fill="#FFD98A" />
          </svg>
        ))}
      </div>

      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between z-20" dir="auto">
        <div className="flex items-center gap-2 min-w-0">
          <span className={`relative h-2 w-2 rounded-full shrink-0 ${toneDot}`}>
            {status.tone === 'accent' && <span className={`absolute inset-0 rounded-full ${toneDot} animate-ping`} />}
          </span>
          <span key={status.text} className={`font-mono text-[10px] truncate ${toneText}`} style={{ animation: 'rain-fadein 0.35s ease-out' }}>
            {status.text}
          </span>
        </div>
        <span className={`font-mono text-[9px] uppercase tracking-[0.2em] whitespace-nowrap ps-2 ${toneText}`}>{status.label}</span>
      </div>

      <style>{`
        @keyframes rain-fall {
          0%   { transform: translate(-50%, -10px); opacity: 0; }
          12%  { opacity: 1; }
          82%  { opacity: 1; }
          100% { transform: translate(-50%, 95px); opacity: 0; }
        }
        @keyframes foam-fall {
          0%   { transform: translate(-50%, -10px) scale(0.6); opacity: 0; }
          15%  { opacity: 1; }
          50%  { transform: translate(calc(-50% + 6px), 45px) scale(1); }
          85%  { opacity: 1; }
          100% { transform: translate(calc(-50% - 4px), 92px) scale(1.1); opacity: 0; }
        }
        @keyframes rain-ripple {
          0%   { transform: translateX(-50%) scale(0.3) rotate(0deg); opacity: 0; }
          30%  { opacity: 1; }
          80%  { transform: translateX(-50%) scale(1.4) rotate(45deg); opacity: 0; }
          100% { transform: translateX(-50%) scale(1.4) rotate(45deg); opacity: 0; }
        }
        @keyframes rain-fadein {
          from { opacity: 0; transform: translateY(2px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes shine-sweep {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}

/* ----------------------------------------------------------------
   Feature 3 — Cursor scheduler
---------------------------------------------------------------- */
function BookingScheduler() {
  const { t } = useLang()
  const s = t.features.scheduler
  const [step, setStep] = useState(0)
  const activeDay = 2

  useEffect(() => {
    const interval = setInterval(() => setStep((prev) => (prev + 1) % 5), 1400)
    return () => clearInterval(interval)
  }, [])

  const cursorPos = (() => {
    switch (step) {
      case 1: return { x: 60, y: 60, opacity: 1 }
      case 2:
      case 3: return { x: 60 + activeDay * 36, y: 60, opacity: 1 }
      case 4: return { x: 130, y: 130, opacity: 1 }
      default: return { x: 8, y: 110, opacity: 0 }
    }
  })()

  return (
    <div className="relative h-44 w-full bg-white border border-divider rounded-3xl p-5 overflow-hidden" dir="ltr">
      <div className="flex items-center justify-between mb-3" dir="auto">
        <span className="font-mono text-[10px] uppercase tracking-widest text-muted">{s.week}</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-primary-dark bg-primary/15 px-2 py-0.5 rounded-full">{s.tag}</span>
      </div>
      <div className="grid grid-cols-7 gap-2 mb-4">
        {s.days.map((d, idx) => (
          <div
            key={idx}
            className={`flex flex-col items-center justify-center h-9 rounded-xl text-xs font-medium transition-all duration-300 ${
              step >= 3 && idx === activeDay ? 'bg-deep text-white scale-110 shadow-lg shadow-ink/30' : 'bg-background text-ink'
            }`}
          >
            <span className={`font-mono text-[9px] ${step >= 3 && idx === activeDay ? 'text-primary' : 'text-muted'}`}>{d}</span>
            <span className="font-display font-semibold text-sm">{idx + 1}</span>
          </div>
        ))}
      </div>
      <button
        className={`w-full py-2.5 rounded-2xl font-semibold text-xs transition-all duration-300 ${step === 4 ? 'bg-primary text-deep scale-[1.02] shadow-md shadow-primary/30' : 'bg-divider/60 text-muted'}`}
        tabIndex={-1}
        dir="auto"
      >
        {step >= 3 ? s.confirmed : s.pick}
      </button>
      <div
        className="absolute pointer-events-none transition-all duration-500 ease-out"
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px`, opacity: cursorPos.opacity, transform: step === 3 ? 'scale(0.85)' : 'scale(1)' }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M5 3L19 12L12 13L9 20L5 3Z" fill="#141518" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

function Features() {
  const { t } = useLang()
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true },
        y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.15,
      })
      gsap.from('.feature-heading > *', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 90%', once: true },
        y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08,
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const components = [FormulaShuffler, WashBay, BookingScheduler]

  return (
    <section ref={sectionRef} className="relative py-28 sm:py-36 px-6 sm:px-10 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="feature-heading max-w-3xl mb-16 sm:mb-20">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">{t.features.eyebrow}</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
            {t.features.h1}
            <span className="block font-serif italic font-medium text-primary-dark mt-1">{t.features.h2}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.features.cards.map((card, idx) => {
            const Component = components[idx]
            return (
              <article key={idx} className="feature-card group relative bg-surface border border-divider rounded-5xl p-7 hover:border-primary/50 transition-colors duration-500 shadow-sm hover:shadow-xl hover:shadow-primary/10">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">{card.eyebrow}</span>
                  <ArrowUpRight className="h-5 w-5 flip-rtl text-ink/30 group-hover:text-primary transition-all" strokeWidth={1.8} />
                </div>
                <Component />
                <div className="mt-6">
                  <h3 className="font-display font-bold text-2xl text-ink leading-tight">{card.heading}</h3>
                  <p className="font-serif italic text-primary-dark text-lg mt-1">{card.sub}</p>
                  <p className="text-muted text-[15px] mt-4 leading-relaxed">{card.text}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   WHY — 6 reasons (samssteam "WHY!" grid)
---------------------------------------------------------------- */
function Why() {
  const { t } = useLang()
  const [ref, visible] = useReveal()

  return (
    <section id="pourquoi" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-graphite text-white overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-[0.1]" />
      <div className="absolute bottom-0 start-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div {...reveal(visible, 0, 'lg:col-span-4')}>
          <span className="font-mono text-[11px] uppercase letter-wide text-primary">{t.services.spaced}</span>
          <h2 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl mt-5 leading-[0.95] tracking-tight">
            {t.why.eyebrow}
            <span className="block font-serif italic font-medium text-primary">{t.why.h}</span>
          </h2>
          <div className="mt-10 hidden lg:block h-px w-24 bg-primary" />
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 rounded-5xl overflow-hidden border border-white/10">
          {t.why.items.map((it, i) => {
            const Icon = WHY_ICONS[i]
            return (
              <div
                key={i}
                style={{ transitionDelay: visible ? `${i * 90}ms` : '0ms' }}
                className={`group bg-graphite p-7 sm:p-8 hover:bg-graphite-2 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
              >
                <div className="flex items-start gap-5">
                  <span className="h-12 w-12 shrink-0 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-500">
                    <Icon className="h-5 w-5 text-primary group-hover:text-deep" strokeWidth={2} />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-lg uppercase tracking-wide">{it.title}</h3>
                    <p className="text-white/55 text-sm leading-relaxed mt-1.5">{it.text}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Equipment marquee (replaces "AS USED BY" logo strip)
---------------------------------------------------------------- */
function GearStrip() {
  const { t } = useLang()
  const items = [...t.gear.items, ...t.gear.items]
  return (
    <section className="relative bg-primary text-deep py-5 overflow-hidden" aria-label={t.gear.eyebrow}>
      <div className="flex items-center">
        <div className="hidden sm:flex shrink-0 items-center gap-2 bg-deep text-primary font-mono text-[11px] uppercase tracking-[0.25em] px-5 py-2 rounded-full ms-6 me-2 z-10">
          <Crown className="h-3.5 w-3.5" />
          {t.gear.eyebrow}
        </div>
        <div className="overflow-hidden flex-1 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
          <div className="marquee-track flex w-max animate-marquee">
            {items.map((label, i) => {
              const Icon = GEAR_ICONS[i % GEAR_ICONS.length]
              return (
                <span key={i} className="inline-flex items-center gap-3 px-7 font-display font-bold text-base sm:text-lg whitespace-nowrap" dir="auto">
                  <Icon className="h-5 w-5" strokeWidth={2.2} />
                  {label}
                  <span className="ms-7 h-1.5 w-1.5 rounded-full bg-deep/40" />
                </span>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Pillars — CountUp stats
---------------------------------------------------------------- */
function CountUp({ target, duration = 1800 }) {
  const [count, setCount] = useState(0)
  const elemRef = useRef(null)
  const startedRef = useRef(false)

  useEffect(() => {
    const el = elemRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !startedRef.current) {
            startedRef.current = true
            const startTime = performance.now()
            const animate = (now) => {
              const progress = Math.min((now - startTime) / duration, 1)
              const eased = 1 - Math.pow(1 - progress, 3)
              setCount(Math.floor(target * eased))
              if (progress < 1) requestAnimationFrame(animate)
              else setCount(target)
            }
            requestAnimationFrame(animate)
          }
        })
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return <span ref={elemRef}>{count}</span>
}

function Pillars() {
  const { t } = useLang()
  const [ref, visible] = useReveal()
  const p = t.pillars

  return (
    <section ref={ref} className="relative py-28 sm:py-36 px-6 sm:px-10 lg:px-16 overflow-hidden bg-background">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[44rem] max-w-full rounded-full bg-primary/15 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 sm:mb-20 transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs uppercase tracking-[0.3em] text-primary-dark mb-5">{p.eyebrow}</span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink leading-[1.05] tracking-tight">
              {p.h1}
              <span className="block font-serif italic font-medium text-primary-dark">{p.h2}</span>
            </h2>
          </div>
          <p className="text-muted text-lg leading-relaxed max-w-md lg:text-end">{p.intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-divider rounded-5xl overflow-hidden border border-divider shadow-xl shadow-ink/5">
          {p.items.map((item, i) => (
            <article
              key={i}
              style={{ transitionDelay: visible ? `${i * 150}ms` : '0ms' }}
              className={`relative bg-surface p-9 sm:p-12 group overflow-hidden transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                  {item.n} / {item.title}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-primary/50 group-hover:bg-primary group-hover:scale-150 transition-all duration-500" />
              </div>
              <div className="flex items-end gap-1 leading-none" dir="ltr">
                <span className="font-display font-extrabold text-[6rem] sm:text-[8rem] md:text-[7rem] lg:text-[9rem] leading-[0.85] text-ink tabular-nums tracking-tight">
                  <CountUp target={item.target} duration={1800 + i * 200} />
                </span>
                <span className="font-serif italic font-medium text-4xl sm:text-5xl md:text-6xl text-primary-dark mb-3 sm:mb-4">{item.suffix}</span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary-dark mt-5">{item.label}</p>
              <p className="text-muted text-[15px] mt-6 leading-relaxed max-w-xs">{item.desc}</p>
              <div className="absolute bottom-0 left-9 right-9 sm:left-12 sm:right-12 h-px bg-divider overflow-hidden">
                <div className="h-full bg-gradient-to-r from-transparent via-primary to-transparent" style={{ animation: `pillar-sweep 4s ease-in-out ${i * 0.4}s infinite` }} />
              </div>
            </article>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes pillar-sweep {
          0%   { transform: translateX(-100%); }
          50%  { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  )
}

/* ----------------------------------------------------------------
   Protocol — sticky stacking cards
---------------------------------------------------------------- */
function Protocol() {
  const { t } = useLang()
  const containerRef = useRef(null)
  const pr = t.protocol

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card')
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        gsap.to(card, {
          scrollTrigger: { trigger: card, start: 'top top+=100', endTrigger: cards[cards.length - 1], end: 'top top+=120', scrub: 1 },
          scale: 0.92,
          filter: 'blur(6px) saturate(0.7)',
          opacity: 0.5,
          ease: 'none',
        })
      })
    }, containerRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="processus" ref={containerRef} className="relative px-4 sm:px-6 pt-8 pb-24 bg-background">
      <div className="max-w-7xl mx-auto mb-16 px-2 sm:px-10">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">{pr.eyebrow}</span>
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight max-w-3xl">
          {pr.h1}
          <span className="block font-serif italic font-medium text-primary-dark">{pr.h2}</span>
        </h2>
      </div>

      <div className="space-y-8">
        {pr.steps.map((step, idx) => (
          <article key={idx} className="protocol-card sticky top-24 sm:top-28 mx-auto max-w-6xl bg-deep text-white border border-white/10 rounded-6xl overflow-hidden shadow-2xl shadow-ink/30">
            <div className="grid lg:grid-cols-5 gap-0 min-h-[60vh] lg:min-h-[70vh]">
              <div className="lg:col-span-3 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">{step.meta}</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-deep bg-primary px-2.5 py-1 rounded-full whitespace-nowrap">{pr.badge}</span>
                </div>
                <div className="my-10 sm:my-12">
                  <span className="font-display font-extrabold text-[6rem] sm:text-[10rem] leading-none text-primary/20 -mb-4 block">{step.num}</span>
                  <h3 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight">{step.title}</h3>
                  <p className="font-serif italic text-primary text-2xl sm:text-3xl mt-3">{step.tagline}</p>
                </div>
                <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-lg">{step.text}</p>
              </div>
              <div className="lg:col-span-2 relative overflow-hidden min-h-[280px] lg:min-h-full bg-graphite">
                <img src={IMG.steps[idx]} alt={step.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-deep/20" />
                <div className="absolute top-5 start-5 flex items-center gap-2 bg-deep/80 backdrop-blur-sm rounded-full ps-3 pe-4 py-1.5 border border-white/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="font-mono text-[10px] uppercase tracking-widest text-white">
                    {pr.stepWord} {step.num}
                  </span>
                </div>
                <div className="absolute bottom-4 end-4 font-mono text-[10px] uppercase tracking-widest text-white/70" dir="ltr">
                  {step.num} / {BRAND}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Offers — "New" plans + shop coming soon
---------------------------------------------------------------- */
function Offers() {
  const { t } = useLang()
  const { openQuote } = useQuote()
  const o = t.offers
  const [ref, visible] = useReveal()
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const icons = [Crown, Building2]

  return (
    <section id="abonnements" ref={ref} className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-deep text-white overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-[0.1]" />
      <div className="absolute -top-20 start-1/3 h-80 w-[36rem] max-w-full rounded-full bg-primary/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto">
        <div {...reveal(visible, 0, 'mb-14')}>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
            {o.h1}
            <span className="block font-serif italic font-medium text-primary">{o.h2}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {o.items.map((it, i) => {
            const Icon = icons[i]
            return (
              <article
                key={i}
                style={{ transitionDelay: visible ? `${i * 120}ms` : '0ms' }}
                className={`group relative rounded-5xl p-8 sm:p-10 border overflow-hidden transition-all duration-1000 ease-out ${
                  i === 0 ? 'bg-gradient-to-br from-graphite-2 to-graphite border-primary/40' : 'bg-graphite border-white/10'
                } ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <div className="absolute -top-16 -end-16 h-40 w-40 rounded-full bg-primary/10 blur-2xl group-hover:bg-primary/20 transition" />
                <div className="relative flex items-center justify-between mb-8">
                  <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-deep bg-primary px-3 py-1 rounded-full">{o.tag}</span>
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="relative font-display font-bold text-3xl leading-tight">{it.title}</h3>
                <p className="relative font-serif italic text-primary text-xl mt-1">{o.onQuote}</p>
                <ul className="relative mt-7 space-y-3">
                  {it.lines.map((l, j) => (
                    <li key={j} className="flex items-center gap-3 text-white/75 text-[15px]">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      {l}
                    </li>
                  ))}
                </ul>
                <button onClick={() => openQuote()} className="relative mt-9 magnetic-btn inline-flex items-center gap-2 border border-primary/60 text-primary hover:bg-primary hover:text-deep font-semibold px-6 py-3 rounded-full transition-colors">
                  {o.cta}
                  <ArrowRight className="h-4 w-4 flip-rtl" />
                </button>
              </article>
            )
          })}

          {/* Shop coming soon */}
          <article
            style={{ transitionDelay: visible ? '240ms' : '0ms' }}
            className={`relative rounded-5xl p-8 sm:p-10 bg-primary text-deep overflow-hidden transition-all duration-1000 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="absolute inset-0 opacity-[0.15] grid-bg" style={{ backgroundImage: 'linear-gradient(rgba(14,15,17,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(14,15,17,.3) 1px, transparent 1px)' }} />
            <div className="relative flex items-center justify-between mb-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-primary bg-deep px-3 py-1 rounded-full">{o.shop.soon}</span>
              <Store className="h-6 w-6" />
            </div>
            <h3 className="relative font-display font-extrabold text-3xl uppercase leading-tight">{o.shop.h}</h3>
            <p className="relative text-deep/75 mt-4 leading-relaxed">{o.shop.text}</p>
            {done ? (
              <p className="relative mt-8 font-semibold">{o.shop.done}</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (email) setDone(true) // TODO: connect to newsletter provider
                }}
                className="relative mt-8 flex flex-col gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={o.shop.placeholder}
                  dir="ltr"
                  className="w-full bg-white/70 border border-deep/10 rounded-full px-5 py-3.5 text-ink placeholder-ink/50 outline-none focus:ring-4 focus:ring-deep/15"
                />
                <button type="submit" className="magnetic-btn bg-deep text-primary font-bold px-6 py-3.5 rounded-full">
                  {o.shop.button}
                </button>
              </form>
            )}
          </article>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Emergency / 7-day band
---------------------------------------------------------------- */
function Emergency() {
  const { t } = useLang()
  const e = t.emergency
  const [ref, visible] = useReveal()
  return (
    <section ref={ref} className="relative overflow-hidden bg-deep">
      <img src={IMG.emergency} alt={e.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-deep via-deep/70 to-deep/10" />
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-24 sm:py-32">
        <div {...reveal(visible, 0, 'max-w-xl')}>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.3em] text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-primary animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-primary" />
            </span>
            7 / 7 · 365
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white mt-5 leading-[1.02] tracking-tight">
            {e.h1}
            <span className="block font-serif italic font-medium text-primary">{e.h2}</span>
          </h2>
          <p className="text-white/70 text-lg mt-6 leading-relaxed">{e.text}</p>
          <a href={`tel:${PHONE_TEL}`} className="mt-9 magnetic-btn inline-flex items-center gap-3 bg-primary text-deep font-bold px-7 py-4 rounded-full shadow-2xl shadow-primary/30">
            <PhoneCall className="h-5 w-5" />
            {e.call} · <span className="ltr-nums">{PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   Quote form (used in modal + contact section)
---------------------------------------------------------------- */
const inputCls =
  'w-full bg-background border border-divider rounded-2xl px-4 py-3.5 text-ink placeholder-muted/60 focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition font-body'

function Field({ label, type = 'text', required, value, onChange, dir, autoComplete }) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
        {label} {required && <span className="text-primary-dark">*</span>}
      </span>
      <input type={type} required={required} value={value} dir={dir} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} className={inputCls} />
    </label>
  )
}

const EMPTY = { first: '', last: '', email: '', phone: '', make: '', model: '', service: '', area: '', message: '' }

function QuoteForm({ initialService = '', compact = false }) {
  const { t } = useLang()
  const c = t.contact
  const [form, setForm] = useState({ ...EMPTY, service: initialService === '' ? '' : String(initialService) })
  const [files, setFiles] = useState([])
  const [status, setStatus] = useState('idle')
  const [drag, setDrag] = useState(false)

  useEffect(() => {
    setForm((f) => ({ ...f, service: initialService === '' ? '' : String(initialService) }))
  }, [initialService])

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }))
  const handleFiles = (newFiles) => setFiles((prev) => [...prev, ...Array.from(newFiles)].slice(0, 5))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.first || !form.phone || form.service === '') return
    setStatus('sending')
    // TODO: connect to a real backend (email / WhatsApp API / CRM). Simulated for now.
    setTimeout(() => setStatus('sent'), 1200)
  }

  if (status === 'sent') {
    return (
      <div className="text-center py-12">
        <div className="h-16 w-16 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-6">
          <CheckCircle2 className="h-8 w-8 text-primary-dark" />
        </div>
        <h3 className="font-display font-bold text-2xl text-ink mb-3">{c.thanks}</h3>
        <p className="text-muted max-w-md mx-auto">{c.thanksText}</p>
        <button
          onClick={() => {
            setForm({ ...EMPTY })
            setFiles([])
            setStatus('idle')
          }}
          className="mt-8 inline-flex items-center gap-2 border border-divider text-ink font-semibold px-6 py-3 rounded-full hover:border-primary transition"
        >
          {c.again}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
        <Field label={c.fields.first} required value={form.first} onChange={set('first')} autoComplete="given-name" />
        <Field label={c.fields.last} value={form.last} onChange={set('last')} autoComplete="family-name" />
        <Field label={c.fields.email} type="email" value={form.email} onChange={set('email')} dir="ltr" autoComplete="email" />
        <Field label={c.fields.phone} type="tel" required value={form.phone} onChange={set('phone')} dir="ltr" autoComplete="tel" />
        <Field label={c.fields.make} value={form.make} onChange={set('make')} />
        <Field label={c.fields.model} value={form.model} onChange={set('model')} />
      </div>

      <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 mt-4 sm:mt-5">
        <label className="block">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">
            {c.fields.service} <span className="text-primary-dark">*</span>
          </span>
          <div className="relative">
            <select required value={form.service} onChange={(e) => set('service')(e.target.value)} className={`${inputCls} appearance-none pe-10 cursor-pointer`}>
              <option value="" disabled>
                {c.choose}
              </option>
              {t.services.items.map((s, i) => (
                <option key={i} value={String(i)}>
                  {s.title} · {s.price} {t.services.currency}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
          </div>
        </label>
        <Field label={c.fields.area} value={form.area} onChange={set('area')} autoComplete="street-address" />
      </div>

      <label className="block mt-4 sm:mt-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-2 block">{c.fields.message}</span>
        <textarea value={form.message} onChange={(e) => set('message')(e.target.value)} rows={compact ? 3 : 4} placeholder={c.placeholder} className={`${inputCls} resize-none`} />
      </label>

      {!compact && (
        <div
          onDragOver={(e) => {
            e.preventDefault()
            setDrag(true)
          }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDrag(false)
            handleFiles(e.dataTransfer.files)
          }}
          className={`mt-5 border-2 border-dashed rounded-3xl p-6 text-center transition-colors cursor-pointer ${drag ? 'border-primary bg-primary/5' : 'border-divider hover:border-primary/60'}`}
        >
          <input type="file" multiple id="file-up" className="hidden" onChange={(e) => handleFiles(e.target.files)} accept="image/*" />
          <label htmlFor="file-up" className="cursor-pointer block">
            <Upload className="h-6 w-6 mx-auto text-primary-dark mb-2" />
            <p className="font-display font-semibold text-ink text-sm">{c.upload}</p>
            <p className="text-xs text-muted mt-1">{c.uploadHint}</p>
            {files.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2 justify-center">
                {files.map((f, i) => (
                  <span key={i} className="inline-flex items-center gap-1.5 bg-primary/15 text-primary-dark text-xs px-3 py-1.5 rounded-full font-mono" dir="ltr">
                    <CheckCircle2 className="h-3 w-3" />
                    {f.name.length > 22 ? f.name.slice(0, 22) + '…' : f.name}
                  </span>
                ))}
              </div>
            )}
          </label>
        </div>
      )}

      <div className="mt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-xs text-muted inline-flex items-center gap-2">
          <Lock className="h-3.5 w-3.5 text-primary-dark" />
          {c.safe}
        </p>
        <button
          type="submit"
          disabled={status === 'sending'}
          className="magnetic-btn inline-flex items-center gap-2 bg-deep text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-ink/20 disabled:opacity-60 whitespace-nowrap w-full sm:w-auto justify-center"
        >
          {status === 'sending' ? (
            <>
              <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-primary animate-spin" />
              {c.sending}
            </>
          ) : (
            <>
              {c.send}
              <ArrowRight className="h-4 w-4 flip-rtl text-primary" />
            </>
          )}
        </button>
      </div>
    </form>
  )
}

/* ----------------------------------------------------------------
   Quote modal
---------------------------------------------------------------- */
function QuoteModal({ open, service, onClose }) {
  const { t } = useLang()

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <div className={`fixed inset-0 z-[70] flex items-end sm:items-center justify-center transition-all duration-500 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} role="dialog" aria-modal="true" aria-label={t.quote.title}>
      <div className="absolute inset-0 bg-deep/80 backdrop-blur-xl" onClick={onClose} />
      <div className={`relative w-full sm:max-w-2xl max-h-[92dvh] overflow-y-auto bg-surface rounded-t-5xl sm:rounded-5xl shadow-2xl transition-transform duration-500 ${open ? 'translate-y-0 sm:scale-100' : 'translate-y-10 sm:scale-95'}`}>
        <div className="sticky top-0 z-10 bg-deep text-white px-6 sm:px-9 py-6 flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">{BRAND}</span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase mt-1">{t.quote.title}</h2>
            <p className="text-white/60 text-sm mt-1">{t.quote.sub}</p>
          </div>
          <button onClick={onClose} className="h-10 w-10 shrink-0 rounded-full bg-white/10 hover:bg-primary hover:text-deep flex items-center justify-center transition" aria-label={t.quote.close}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-6 sm:p-9">{open && <QuoteForm initialService={service} compact />}</div>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Contact section
---------------------------------------------------------------- */
function ContactCard({ href, Icon, label, value, ltr, external }) {
  const inner = (
    <>
      <span className="h-12 w-12 shrink-0 rounded-2xl bg-deep flex items-center justify-center group-hover:bg-primary transition">
        <Icon className="h-5 w-5 text-primary group-hover:text-deep" />
      </span>
      <span className="min-w-0">
        <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">{label}</span>
        <span className={`block font-display font-semibold text-ink text-base sm:text-lg [overflow-wrap:anywhere] ${ltr ? 'ltr-nums' : ''}`}>{value}</span>
      </span>
    </>
  )
  return href ? (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="lift-on-hover flex items-center gap-4 group">
      {inner}
    </a>
  ) : (
    <div className="flex items-center gap-4 group">{inner}</div>
  )
}

function ContactSection() {
  const { t } = useLang()
  const c = t.contact
  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">{c.eyebrow}</span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-ink mt-4 leading-[1.05] tracking-tight">
            {c.h1}
            <span className="block font-serif italic font-medium text-primary-dark">{c.h2}</span>
          </h2>
          <p className="text-muted text-lg mt-6 leading-relaxed max-w-md">{c.intro}</p>
          <div className="mt-10 space-y-4">
            <ContactCard href={`tel:${PHONE_TEL}`} Icon={Phone} label={c.call} value={PHONE_DISPLAY} ltr />
            <ContactCard href={WHATSAPP_URL} Icon={MessageCircle} label={`${c.wa} · ${c.waText}`} value={PHONE_DISPLAY} ltr external />
            <ContactCard href={`mailto:${EMAIL}`} Icon={Mail} label={c.write} value={EMAIL} ltr />
            <ContactCard Icon={MapPin} label={c.zone} value={c.zoneText} />
            <ContactCard Icon={Clock} label={c.hours} value={c.hoursText} />
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="bg-surface border border-divider rounded-5xl p-6 sm:p-10 shadow-xl shadow-ink/5">
            <QuoteForm />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ----------------------------------------------------------------
   AI chat assistant (calls /api/chat, streams the reply)
---------------------------------------------------------------- */
function ChatWidget() {
  const { t, lang } = useLang()
  const { openQuote } = useQuote()
  const c = t.chatbot
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([]) // {role, content, error?}
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const listRef = useRef(null)
  const inputRef = useRef(null)
  const abortRef = useRef(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    setTimeout(() => inputRef.current?.focus(), 250)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => () => abortRef.current?.abort(), [])

  const send = async (text) => {
    const content = text.trim()
    if (!content || busy) return
    const history = [...messages.filter((m) => !m.error), { role: 'user', content }]
    setMessages([...messages, { role: 'user', content }])
    setInput('')
    setBusy(true)
    const ctrl = new AbortController()
    abortRef.current = ctrl
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang, messages: history.map(({ role, content }) => ({ role, content })) }),
        signal: ctrl.signal,
      })
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`)
      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let reply = ''
      setMessages((m) => [...m, { role: 'assistant', content: '' }])
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        reply += decoder.decode(value, { stream: true })
        setMessages((m) => [...m.slice(0, -1), { role: 'assistant', content: reply }])
      }
      if (!reply.trim()) throw new Error('empty')
    } catch (err) {
      if (err.name === 'AbortError') return
      setMessages((m) => {
        const base = m[m.length - 1]?.role === 'assistant' && !m[m.length - 1].content ? m.slice(0, -1) : m
        return [...base, { role: 'assistant', content: c.error, error: true }]
      })
    } finally {
      setBusy(false)
    }
  }

  const waiting = busy && messages[messages.length - 1]?.role === 'user'

  return (
    <>
      {/* Panel */}
      <div
        className={`fixed z-[65] bottom-24 end-4 sm:end-5 w-[min(390px,calc(100vw-2rem))] h-[min(600px,calc(100dvh-8rem))] flex flex-col rounded-4xl overflow-hidden bg-surface shadow-2xl shadow-black/40 border border-divider origin-bottom-right rtl:origin-bottom-left transition-all duration-300 ${
          open ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 translate-y-3 pointer-events-none'
        }`}
        role="dialog"
        aria-label={c.title}
        aria-hidden={!open}
      >
        <div className="bg-deep text-white px-5 py-4 flex items-center gap-3">
          <span className="relative h-10 w-10 rounded-2xl bg-primary flex items-center justify-center shrink-0">
            <Sparkles className="h-5 w-5 text-deep" />
            <span className="absolute -bottom-0.5 -end-0.5 h-3 w-3 rounded-full bg-emerald-400 border-2 border-deep" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display font-bold leading-tight">
              {c.title} <span dir="ltr" className="text-primary">{BRAND}</span>
            </p>
            <p className="text-white/55 text-xs truncate">{c.status}</p>
          </div>
          <button onClick={() => setOpen(false)} className="h-9 w-9 rounded-full bg-white/10 hover:bg-primary hover:text-deep flex items-center justify-center transition" aria-label={c.close}>
            <X className="h-4 w-4" />
          </button>
        </div>

        <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-5 space-y-3 bg-background">
          <Bubble role="assistant">{c.greeting}</Bubble>
          {messages.map((m, i) =>
            m.content ? (
              <Bubble key={i} role={m.role} error={m.error}>
                {m.content}
                {m.error && (
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-1.5 font-semibold text-primary-dark">
                    <MessageCircle className="h-4 w-4" />
                    {c.whatsapp}
                  </a>
                )}
              </Bubble>
            ) : null
          )}
          {waiting && (
            <div className="flex">
              <span className="bg-white border border-divider rounded-2xl rounded-ss-md px-4 py-3 flex gap-1">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-1.5 w-1.5 rounded-full bg-muted animate-bounce" style={{ animationDelay: `${d * 0.15}s` }} />
                ))}
              </span>
            </div>
          )}
          {messages.length === 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {c.suggestions.map((sug) => (
                <button key={sug} onClick={() => send(sug)} className="text-sm border border-primary/50 text-ink bg-white hover:bg-primary hover:border-primary rounded-full px-3.5 py-1.5 transition">
                  {sug}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-divider bg-surface px-3 pt-3 pb-2">
          <div className="flex gap-2 mb-2">
            <button
              onClick={() => {
                setOpen(false)
                openQuote()
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-primary text-deep text-sm font-bold rounded-full py-2 hover:brightness-95 transition"
            >
              <FileText className="h-4 w-4" />
              {c.book}
            </button>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex-1 inline-flex items-center justify-center gap-1.5 border border-divider text-ink text-sm font-semibold rounded-full py-2 hover:border-primary transition">
              <MessageCircle className="h-4 w-4 text-primary-dark" />
              {c.whatsapp}
            </a>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="flex items-end gap-2"
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, 1500))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  send(input)
                }
              }}
              rows={1}
              dir="auto"
              placeholder={c.placeholder}
              className="flex-1 resize-none max-h-28 bg-background border border-divider rounded-2xl px-4 py-2.5 text-[15px] text-ink placeholder-muted/70 outline-none focus:border-primary focus:ring-4 focus:ring-primary/20"
            />
            <button type="submit" disabled={busy || !input.trim()} className="h-11 w-11 shrink-0 rounded-full bg-deep text-primary flex items-center justify-center disabled:opacity-40 transition" aria-label={c.send}>
              <ArrowUp className="h-5 w-5" />
            </button>
          </form>
          <p className="text-[10px] text-muted text-center mt-2 leading-tight">{c.disclaimer}</p>
        </div>
      </div>

      {/* Launcher */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="group fixed bottom-5 end-5 z-[66] flex items-center gap-2 bg-primary text-deep rounded-full shadow-2xl shadow-primary/40 ring-pulse ps-4 pe-4 py-3.5 transition-all"
        aria-label={open ? c.close : c.open}
        aria-expanded={open}
      >
        {open ? <X className="h-5 w-5" strokeWidth={2.4} /> : <MessageCircle className="h-5 w-5" strokeWidth={2.4} />}
        {!open && <span className="max-w-0 overflow-hidden whitespace-nowrap font-semibold text-sm group-hover:max-w-[14rem] transition-all duration-500">{c.open}</span>}
      </button>
    </>
  )
}

function Bubble({ role, error, children }) {
  const mine = role === 'user'
  return (
    <div className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
      <div
        dir="auto"
        className={`max-w-[85%] whitespace-pre-wrap text-[15px] leading-relaxed px-4 py-2.5 rounded-2xl ${
          mine ? 'bg-deep text-white rounded-se-md' : error ? 'bg-primary/10 border border-primary/30 text-ink rounded-ss-md' : 'bg-white border border-divider text-ink rounded-ss-md'
        }`}
      >
        {children}
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------
   Footer
---------------------------------------------------------------- */
export function Footer() {
  const { t } = useLang()
  const f = t.footer
  const linkCls = 'text-white/60 hover:text-primary transition text-sm'

  return (
    <footer className="relative bg-deep text-white overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 grid-bg opacity-[0.08]" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[40rem] max-w-full rounded-full bg-primary/10 blur-3xl" />

      <div className="relative px-6 sm:px-10 lg:px-16 pt-20 pb-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Logo size="lg" />
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary mt-8 mb-3">{f.aboutTitle}</p>
            <p className="text-white/55 text-sm leading-relaxed max-w-sm">{f.about}</p>
            <Socials className="mt-6" />
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary mb-5">{f.services}</p>
            <ul className="space-y-3">
              {t.services.items.map((s, i) => (
                <li key={i}>
                  <a href="/#services" className={linkCls}>{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary mb-5">{f.quick}</p>
            <ul className="space-y-3">
              {f.links.map((l) => (
                <li key={l.href}>
                  <a href={`/${l.href}`} className={linkCls}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary mb-5">{f.contact}</p>
            <ul className="space-y-3.5">
              <li>
                <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-3 text-white/75 hover:text-primary transition text-sm">
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="ltr-nums">{PHONE_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/75 hover:text-primary transition text-sm">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 text-white/75 hover:text-primary transition text-sm break-all">
                  <Mail className="h-4 w-4 text-primary shrink-0" />
                  {EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/75 text-sm">
                <MapPin className="h-4 w-4 text-primary" />
                {f.city}
              </li>
            </ul>
            <a href="/#contact" className="mt-6 block rounded-3xl border border-white/10 bg-white/[0.03] p-5 hover:border-primary/50 transition group">
              <span className="text-white/55 text-sm">{f.orForm}</span>
              <span className="mt-1 flex items-center gap-2 font-display font-bold uppercase tracking-wide text-primary">
                {f.orFormCta}
                <ArrowRight className="h-4 w-4 flip-rtl transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </span>
            </a>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping" />
              <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/60">{f.status}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white/50 text-xs font-mono">
            <Link to="/confidentialite" className="hover:text-primary transition">{f.privacy}</Link>
            <Link to="/conditions" className="hover:text-primary transition">{f.terms}</Link>
            <span>
              <span dir="ltr">© {new Date().getFullYear()} {BRAND}.</span> {f.rights}
            </span>
            <a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="inline-flex items-center gap-1.5 hover:text-primary transition">
              <ArrowUp className="h-3.5 w-3.5" />
              {f.top}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ----------------------------------------------------------------
   App
---------------------------------------------------------------- */
export default function App() {
  const { lang } = useLang()
  const [quote, setQuote] = useState({ open: false, service: '' })
  const openQuote = (service = '') => setQuote({ open: true, service: typeof service === 'number' ? service : '' })
  const closeQuote = useRef(() => setQuote((q) => ({ ...q, open: false }))).current

  useEffect(() => {
    const t1 = setTimeout(() => ScrollTrigger.refresh(), 200)
    const t2 = setTimeout(() => ScrollTrigger.refresh(), 1000)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [lang])

  return (
    <QuoteCtx.Provider value={{ openQuote }}>
      <div className="relative bg-deep">
        <div className="noise-overlay" />
        <TopBar />
        <Navbar />
        <main>
          <Hero />
          <Welcome />
          <ServicesTiles />
          <Features />
          <Why />
          <GearStrip />
          <Pillars />
          <Protocol />
          <Offers />
          <Emergency />
          <ContactSection />
        </main>
        <Footer />
        <ChatWidget />
        <QuoteModal open={quote.open} service={quote.service} onClose={closeQuote} />
      </div>
    </QuoteCtx.Provider>
  )
}
