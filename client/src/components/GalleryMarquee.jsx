import { Link } from 'react-router-dom'
import projects from '../data/projects.json'
import { trackEvent } from '../lib/track'

const games = projects.filter(p => p.category === 'Games' || p.category === 'Hobbies')
const builds = projects.filter(p => p.category === 'Projects')
const extras = [
  { id: 'pet-clinic', title: 'Pet Clinic testing' },
  { id: 'ci-pipeline', title: 'CI/CD pipeline' },
  { id: 'rentxe', title: 'RentXe' },
  { id: 'saigon', title: 'Ho Chi Minh City' },
  { id: 'bangkok', title: 'Bangkok' },
]

function Row({ items, reverse = false, accent }) {
  const loop = [...items, ...items]
  return (
    <div className={`marquee ${reverse ? 'marquee-reverse' : ''}`}>
      <div className="marquee-track">
        {loop.map((p, i) => (
          <Link
            key={`${p.id}-${i}`}
            to="/projects"
            onClick={() => trackEvent('project_click', { id: p.id, target: 'marquee' })}
            tabIndex={i >= items.length ? -1 : 0}
            aria-hidden={i >= items.length ? 'true' : undefined}
            className="group relative block w-56 sm:w-64 aspect-[16/9] overflow-hidden border flex-shrink-0"
            style={{ borderColor: 'var(--border-hairline-strong)' }}
          >
            <img
              src={`/art/${p.id}.svg`}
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
  return (
    <section aria-label="Gallery" className="mb-24 -mx-4 sm:-mx-6 xl:-mx-8">
      <p className="font-mono-label text-xs mb-4 px-4 sm:px-6 xl:px-8 max-w-5xl mx-auto" style={{ color: 'var(--accent-game)' }}>
        Worlds I live in
      </p>
      <div className="space-y-4">
        <Row items={games} accent="var(--accent-game)" />
        <Row items={[...builds, ...extras]} reverse accent="var(--accent-dev)" />
      </div>
    </section>
  )
}
