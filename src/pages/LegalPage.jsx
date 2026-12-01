import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../i18n.jsx'
import { Footer } from '../App.jsx'

export default function LegalPage({ content }) {
  const { lang, t, toggle } = useLang()
  const c = content[lang]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="relative min-h-screen bg-background">
      <div className="noise-overlay" />
      <div className="relative max-w-3xl mx-auto px-6 pt-16 pb-24">
        <div className="flex items-center justify-between gap-4 mb-14">
          <Link to="/" className="font-mono text-xs uppercase tracking-[0.2em] text-primary hover:text-primary-dark">
            {t.footer.back}
          </Link>
          <button onClick={toggle} className="rounded-full border border-divider px-3 py-1.5 text-sm font-semibold text-ink hover:border-primary">
            {t.langSwitch}
          </button>
        </div>
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary-dark">╱ monlavageadomicile</span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-ink mt-4 mb-4 tracking-tight">{c.title}</h1>
        <p className="text-muted mb-12">{c.updated}</p>
        <div className="space-y-10">
          {c.sections.map((s, i) => (
            <section key={i}>
              <h2 className="font-display font-bold text-xl text-ink mb-3">{s.h}</h2>
              <p className="text-muted leading-relaxed">{s.p}</p>
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}
