import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useI18n } from '../../i18n/I18nProvider'
import type { MessageKey } from '../../i18n/en'

const LINKS: { to: string; key: MessageKey }[] = [
  { to: '/map', key: 'nav.map' },
  { to: '/species', key: 'nav.species' },
  { to: '/dashboard', key: 'nav.dashboard' },
  { to: '/about', key: 'nav.about' },
]

export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="BioAtlas home">
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="var(--color-accent)" strokeWidth="1.6">
        <path d="M12 2.5c-4.6 3.7-6.5 8.2-6.5 11.6a6.5 6.5 0 0 0 13 0c0-3.4-1.9-7.9-6.5-11.6Z" />
        <path d="M12 9v12.5M12 14l3-2.5M12 17.5l-3-2.5" />
      </svg>
      BioAtlas
    </Link>
  )
}

export function SiteHeader() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="site-nav">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-md focus:top-md btn btn-primary">Skip to content</a>
      <nav aria-label="Main" className="wrap flex items-center justify-between gap-lg" style={{ height: 'var(--nav-height)' }}>
        <Wordmark />
        <div className="hidden items-center gap-xs md:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className="nav-link">
              {t(l.key)}
            </NavLink>
          ))}
          <Link to="/contribute" className="btn btn-secondary btn-sm ml-sm">
            {t('nav.contribute')}
          </Link>
        </div>
        <button
          type="button"
          className="icon-btn md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t('nav.close') : t('nav.menu')}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </nav>
      {open && (
        <div id="mobile-menu" className="sheet md:hidden">
          <ul className="m-0 grid list-none p-0">
            {[...LINKS, { to: '/contribute', key: 'nav.contribute' as MessageKey }].map((l) => (
              <li key={l.to} className="rule-bottom">
                <NavLink to={l.to} className="nav-link w-full" style={{ fontSize: 'var(--text-xl)', minHeight: 64, fontFamily: 'var(--font-display)' }}>
                  {t(l.key)}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
