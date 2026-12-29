import { Link } from 'react-router-dom'
import { buildTiles, gameTiles } from '../data/gallery'
import { useLanguage } from '../i18n/context'
import { trackEvent } from '../lib/track'

function Row({ items, reverse = false, accent }) {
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
            className="group relative block w-56 sm:w-64 aspect-[16/9] overflow-hidden border flex-shrink-0"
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
              className="absolute left-0 bottom-0 px-2.5 py-1 font-mono-label text-xs"
              style={{ background: accent, color: 'var(--on-accent)' }}
            >
              {p.title}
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
    <section aria-label={t('home.gallery')} className="mb-24 -mx-4 sm:-mx-6 xl:-mx-8">
      <p className="font-mono-label text-xs mb-4 px-4 sm:px-6 xl:px-8 max-w-5xl mx-auto" style={{ color: 'var(--accent-game)' }}>
        {t('home.gallery')}
      </p>
      <div className="space-y-4">
        <Row items={gameTiles} accent="var(--accent-game)" />
        <Row items={buildTiles} reverse accent="var(--accent-dev)" />
      </div>
    </section>
  )
}
