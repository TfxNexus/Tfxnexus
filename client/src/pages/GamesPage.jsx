import { useState } from 'react'
import projects from '../data/projects.json'
import { useFetch } from '../hooks/useFetch'
import { API_BASE } from '../lib/apiBase'
import { ROWS, cleanRows } from '../lib/statRows'
import { useLanguage } from '../i18n/context'
import './games.css'

const games = projects.filter(p => p.category === 'Games' || p.category === 'Hobbies')
const byId = id => games.find(g => g.id === id)

// Live rows when the API answers, otherwise the saved or static values.
function useStats({ stats }) {
  const { data, error, loading } = useFetch(stats?.live ? `${API_BASE}/api/stats/${stats.type}` : null)
  if (!stats) return { rows: [] }
  if (!stats.live) return { rows: [[stats.label, stats.value]] }
  const fresh = !error && data ? cleanRows(ROWS[stats.type]?.(data) ?? []) : []
  if (fresh.length) return { rows: fresh, state: 'live' }
  return { rows: (stats.fallback ?? []).map(r => [r.label, r.value]), state: loading ? 'loading' : 'saved' }
}

function Headline({ id, pick, label }) {
  const { rows } = useStats(byId(id))
  const row = rows.find(([name]) => name === pick)
  return (
    <div>
      <strong>{row ? row[1] : '—'}</strong>
      <span>{label}</span>
    </div>
  )
}

function Card({ game, t }) {
  const { rows, state } = useStats(game)
  return (
    <article className={`gp-card ${game.id === 'osu' ? 'gp-wide' : ''}`} style={{ '--c': game.themeColor }}>
      <div className="gp-art">
        <img src={`/photos/${game.id}.jpg`} alt="" loading="lazy"
          onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = game.imageUrl }} />
        {game.characterImage && <img className="gp-char" src={game.characterImage} alt={game.characterName} loading="lazy"
          onError={e => { e.currentTarget.style.display = 'none' }} />}
        <span className="gp-tag">{game.subcategory}</span>
      </div>
      <div className="gp-body">
        <h2>
          {/* Stretched link: the whole card opens the profile. */}
          <a href={game.liveUrl} target="_blank" rel="noopener noreferrer">{game.title}<i aria-hidden="true">↗</i></a>
        </h2>
        <p>{game.description}</p>
        {rows.length > 0 ? (
          <dl>{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        ) : <p className="gp-note">{t(state === 'loading' ? 'card.loading' : 'card.offline')}</p>}
        {state && rows.length > 0 && <small className={`gp-state ${state}`}>{t(`games.state.${state}`)}</small>}
      </div>
    </article>
  )
}

export function GamesPage() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState('All')
  const filters = ['All', ...new Set(games.map(g => g.subcategory))]
  const shown = games.filter(g => filter === 'All' || g.subcategory === filter)
  return (
    <div className="gp">
      <header className="gp-player">
        <p>{t('games.label')}</p>
        <h1>TfxNexus</h1>
        <p>{t('games.intro')}</p>
        <div className="gp-heads">
          <Headline id="osu" pick="Global rank" label={t('games.head.osu')} />
          <Headline id="fortnite" pick="Peak Rank" label={t('games.head.fortnite')} />
          <Headline id="chess" pick="Bullet" label={t('games.head.chess')} />
          <Headline id="youtube" pick="Subscribers" label={t('games.head.youtube')} />
        </div>
      </header>
      <div className="gp-filters">
        {filters.map(f => <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>)}
      </div>
      <div className="gp-grid">{shown.map(g => <Card key={g.id} game={g} t={t} />)}</div>
    </div>
  )
}
