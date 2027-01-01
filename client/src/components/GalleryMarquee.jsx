import { Link } from 'react-router-dom'
import { buildTiles, gameTiles } from '../data/gallery'
import { useLanguage } from '../i18n/context'
import { localizeProject } from '../lib/localize'
import { trackEvent } from '../lib/track'

function Row({ items, reverse = false, accent }) {
  const { t, lang } = useLanguage()
  const loop = [...items, ...items]
  return (
    <div className={`marquee ${reverse ? 'marquee-reverse' : ''}`}>
      <div className="marquee-track">
        {loop.map((p, i) => (
          <Link
            key={`${p.id}-${i}`}
            to={p.to}
            onClick={() => trackEvent('project_click', { id: p.id, target: 'marquee' })}
            tabIndex={i >= items.length ? -1 : 0}
            aria-hidden={i >= items.length ? 'true' : undefined}
            className="group relative block w-64 sm:w-96 aspect-[16/9] overflow-hidden rounded-2xl border flex-shrink-0"
            style={{ borderColor: 'var(--border-hairline-strong)' }}
          >
            <img
              src={p.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <span
              className="absolute left-3 bottom-3 px-3 py-1 rounded-full font-mono-label text-xs"
              style={{ background: accent, color: 'var(--on-accent)' }}
            >
              {p.titleKey ? t(p.titleKey) : localizeProject(p, lang).title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}

export function GalleryMarquee() {
  const { t } = useLanguage()
  return (
    <section aria-label={t('home.gallery')} className="">
      <div className="wrap"><h2 className="big">{t('home.gallery')}</h2></div>
      <div className="space-y-4">
        <Row items={gameTiles} accent="var(--accent-game)" />
        <Row items={buildTiles} reverse accent="var(--accent-dev)" />
      </div>
    </section>
  )
}
