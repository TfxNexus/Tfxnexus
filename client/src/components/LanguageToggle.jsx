import { useLanguage } from '../i18n/context'

export function LanguageToggle() {
  const { t, lang, setLang } = useLanguage()
  const next = lang === 'en' ? 'vi' : 'en'
  return (
    <button
      type="button"
      onClick={() => setLang(next)}
      aria-label={`${t('lang.short')}: ${t('lang.switch')}`}
      title={t('lang.switch')}
      lang={next}
      className="px-3 py-1.5 font-mono-label text-xs border rounded-full transition-all duration-150"
      style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-secondary)', background: 'var(--bg-raised)' }}
    >
      {t('lang.short')}
    </button>
  )
}
