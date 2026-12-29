import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { DarkModeToggle } from './DarkModeToggle'
import { LanguageToggle } from './LanguageToggle'
import { useLanguage } from '../i18n/context'

const links = [
  { to: '/', key: 'nav.home' },
  { to: '/about', key: 'nav.about' },
  { to: '/projects', key: 'nav.projects' },
  { to: '/games', key: 'nav.games' },
  { to: '/resume', key: 'nav.resume' },
  { to: '/history', key: 'nav.history' },
  { to: '/blog', key: 'nav.devlog' },
]

function navLinkClass({ isActive }) {
  return isActive
    ? 'px-3 py-2 rounded-full'
    : 'px-3 py-2 rounded-full transition-colors duration-150 hover:bg-[var(--accent-dev-dim)]'
}

export function NavBar() {
  const { t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  // Escape closes the phone menu
  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = e => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])
  const shortcut = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘K' : 'Ctrl K'

  return (
    <nav
      aria-label={t('nav.main')}
      className="sticky top-0 z-50 backdrop-blur-md border-b"
      style={{ background: 'color-mix(in srgb, var(--bg) 90%, transparent)', borderColor: 'var(--border-hairline)' }}
    >
      <div className="max-w-[84rem] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-xl font-extrabold tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          Johnny Tran
        </NavLink>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1.5 font-mono-label text-xs">
          {links.map(({ to, key }) => (
            <NavLink
              key={to}
              to={to}
              className={navLinkClass}
              end={to === '/'}
              style={({ isActive }) => ({
                background: isActive ? 'var(--text-primary)' : undefined,
                color: isActive ? 'var(--bg)' : 'var(--text-secondary)',
              })}
            >
              {t(key)}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-palette'))}
            aria-label={`${shortcut}: ${t('nav.palette')}`}
            className="ml-3 px-3 py-1.5 border rounded-full text-xs"
            style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-muted)' }}
          >
            {shortcut}
          </button>
          <LanguageToggle />
          <DarkModeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1 lg:hidden">
          <LanguageToggle />
          <DarkModeToggle />
          <button
            onClick={() => setMenuOpen(prev => !prev)}
            type="button"
            aria-label={t('nav.menu')}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="p-3 -mr-2 transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t pb-2 font-mono-label text-xs"
          style={{ borderColor: 'var(--border-hairline)', background: 'var(--bg)' }}
        >
          {links.map(({ to, key }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="block px-5 py-3 transition-colors"
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent-dev)' : 'var(--text-muted)',
              })}
              onClick={() => setMenuOpen(false)}
            >
              {t(key)}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  )
}