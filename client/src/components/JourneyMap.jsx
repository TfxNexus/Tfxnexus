import { useState } from 'react'
import { useLanguage } from '../i18n/context'

// Positions follow real coordinates. Coastlines and borders are left out on purpose.
const at = (lat, lon) => [40 + (lon - 99.5) * 72, 30 + (15 - lat) * 58]
const CITIES = {
  bangkok: { point: at(13.76, 100.5), events: [0, 1, 2, 3] },
  saigon: { point: at(10.82, 106.63), events: [4, 5, 6, 7, 8, 9, 10] },
}

export function JourneyMap() {
  const { t } = useLanguage()
  const [city, setCity] = useState('saigon')
  const [from, to] = [CITIES.bangkok.point, CITIES.saigon.point]
  const path = `M${from} Q${(from[0] + to[0]) / 2 + 60},${from[1] - 30} ${to}`
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  return (
    <section aria-label={t('journey.title')} className="border rounded-2xl p-5 my-8" style={{ borderColor: 'var(--border-hairline-strong)', background: 'var(--bg-raised)', color: 'var(--text-primary)' }}>
      <h2 className="font-bold text-lg">{t('journey.title')}</h2>
      <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>{t('journey.note')}</p>
      <svg viewBox="0 0 600 340" className="w-full h-auto" aria-hidden="true">
        {[60, 120, 180, 240, 300].map(y => <line key={y} x1="0" x2="600" y1={y} y2={y} style={{ stroke: 'var(--border-hairline)' }} />)}
        {[100, 200, 300, 400, 500].map(x => <line key={x} y1="0" y2="340" x1={x} x2={x} style={{ stroke: 'var(--border-hairline)' }} />)}
        <path d={path} fill="none" stroke="#22d3ee" strokeWidth="2.5" strokeDasharray="7 7" />
        {!still && (
          <circle r="6" fill="#f472b6">
            <animateMotion dur="5s" repeatCount="indefinite" path={path} />
          </circle>
        )}
        {Object.entries(CITIES).map(([id, { point: [x, y] }]) => (
          <g key={id} onClick={() => setCity(id)} style={{ cursor: 'pointer' }}>
            <circle cx={x} cy={y} r={city === id ? 20 : 14} fill="#f472b6" opacity="0.2" />
            <circle cx={x} cy={y} r="7" fill={city === id ? '#f472b6' : '#22d3ee'} />
            <text x={Math.min(x, 530)} y={y + 38} textAnchor="middle" fontSize="15" fontWeight="700" style={{ fill: 'var(--text-primary)' }}>{t(`journey.${id}`)}</text>
          </g>
        ))}
      </svg>
      <div className="flex gap-2 my-3">
        {Object.keys(CITIES).map(id => (
          <button key={id} type="button" aria-pressed={city === id} onClick={() => setCity(id)} className="px-3 py-1.5 text-xs border rounded-full"
            style={{ borderColor: 'var(--border-hairline-strong)', background: city === id ? 'var(--accent-dev)' : 'transparent', color: city === id ? 'var(--on-accent)' : 'var(--text-secondary)' }}>
            {t(`journey.${id}`)}
          </button>
        ))}
      </div>
      <ul className="text-sm grid sm:grid-cols-2 gap-x-6 gap-y-1" aria-live="polite">
        {CITIES[city].events.map(n => (
          <li key={n}><b>{t(`history.e${n}.date`)}</b> <span style={{ color: 'var(--text-secondary)' }}>{t(`history.e${n}.title`)}</span></li>
        ))}
      </ul>
    </section>
  )
}
