import credits from '../data/photoCredits.json'
import { useLanguage } from '../i18n/context'

const link = 'underline underline-offset-2'

// Required by the Creative Commons licences of the photos in public/photos/.
export function PhotoCredits() {
  const { t } = useLanguage()
  return (
    <details className="max-w-7xl mx-auto px-4 sm:px-6 pb-10 text-xs" style={{ color: 'var(--text-muted)' }}>
      <summary className="font-mono-label cursor-pointer w-fit">{t('credits.title')}</summary>
      <p className="mt-3 max-w-2xl leading-relaxed">{t('credits.note')}</p>
      <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
        {credits.map(c => (
          <li key={c.id}>
            <a href={c.source} target="_blank" rel="noopener noreferrer" className={link}>{c.title}</a>
            {`, ${c.author}, `}
            <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className={link}>{c.license}</a>
          </li>
        ))}
      </ul>
    </details>
  )
}
