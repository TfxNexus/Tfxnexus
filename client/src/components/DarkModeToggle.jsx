import { Sun, Moon } from 'lucide-react'
import { useDarkMode } from '../hooks/useDarkMode'
import { useLanguage } from '../i18n/context'

export function DarkModeToggle() {
  const [isDark, toggle] = useDarkMode()
  const { t } = useLanguage()
  const label = isDark ? t('theme.toLight') : t('theme.toDark')

  return (
    <button
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex items-center gap-1.5 px-3 py-1.5 font-mono-label text-xs border rounded-full transition-all duration-150"
      style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-secondary)', background: 'var(--bg-raised)' }}
    >
      {isDark ? <Sun size={13} strokeWidth={1.75} /> : <Moon size={13} strokeWidth={1.75} />}
      <span>{isDark ? t('theme.light') : t('theme.dark')}</span>
    </button>
  )
}