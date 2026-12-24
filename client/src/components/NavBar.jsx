import { useState } from 'react'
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
    ? 'font-medium'
    : 'transition-colors duration-150'
}

export function NavBar() {
  const { t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const shortcut = /Mac|iPhone|iPad/.test(navigator.userAgent) ? '⌘K' : 'Ctrl K'

  return (
    <nav
      aria-label={t('nav.main')}
      className="sticky top-0 z-50 backdrop-blur-md border-b"
      style={{ background: 'var(--glass)', borderColor: 'var(--border-hairline)' }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">

        {/* Logo */}
        <NavLink
          to="/"
          className="font-mono-label text-xs"
          style={{ color: 'var(--text-primary)' }}
        >
          Johnny Tran
        </NavLink>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7 font-mono-label text-xs">
          {links.map(({ to, key }) => (
            <NavLink
              key={to}
              to={to}
              className={navLinkClass}
              end={to === '/'}
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent-dev)' : 'var(--text-muted)',
              })}
            >
              {t(key)}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('open-palette'))}
            aria-label={`${shortcut}: ${t('nav.palette')}`}
            className="px-2 py-1 border text-xs"
            style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-muted)' }}
          >
            {shortcut}
          </button>
          <LanguageToggle />
          <DarkModeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1 md:hidden">
          <LanguageToggle />
          <DarkModeToggle />
          <button
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label={t('nav.menu')}
            className="p-2 transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="md:hidden border-t pb-2 font-mono-label text-xs"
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