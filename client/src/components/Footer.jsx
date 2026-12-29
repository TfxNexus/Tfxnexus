import { Link } from 'react-router-dom'
import profile from '../data/profile.json'
import { useLanguage } from '../i18n/context'
import { PhotoCredits } from './PhotoCredits'

export function Footer({ flush = false }) {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className={`border-t ${flush ? '' : 'mt-24'}`} style={{ borderColor: 'var(--border-hairline)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono-label text-xs" style={{ color: 'var(--text-muted)' }}>
          © {year} Johnny Tran
        </p>
        <nav aria-label={t('footer.nav')} className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono-label text-xs">
          <Link to="/about" style={{ color: 'var(--text-muted)' }}>{t('nav.about')}</Link>
          <Link to="/projects" style={{ color: 'var(--text-muted)' }}>{t('nav.projects')}</Link>
          <Link to="/resume" style={{ color: 'var(--text-muted)' }}>{t('nav.resume')}</Link>
          <Link to="/history" style={{ color: 'var(--text-muted)' }}>{t('nav.history')}</Link>
          <Link to="/contact" style={{ color: 'var(--text-muted)' }}>{t('nav.contact')}</Link>
          <a href={`mailto:${profile.contact.email}`} style={{ color: 'var(--text-muted)' }}>{t('footer.email')}</a>
          <a href="https://github.com/TfxNexus" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>
            GitHub
          </a>
        </nav>
      </div>
      <PhotoCredits />
    </footer>
  )
}