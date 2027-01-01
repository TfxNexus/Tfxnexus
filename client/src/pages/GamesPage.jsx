import { useState } from 'react'
import projects from '../data/projects.json'
import { useFetch } from '../hooks/useFetch'
import { API_BASE } from '../lib/apiBase'
import { ROWS, cleanRows, savedRows } from '../lib/statRows'
import { localizeProject } from '../lib/localize'
import { useLanguage } from '../i18n/context'
import { StatGraphs } from '../components/StatGraphs'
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
  return { rows: savedRows(stats), state: loading ? 'loading' : 'saved' }
}

// Picks named stats from one game, with a dash while a value is missing.
function Figures({ id, picks }) {
  const game = byId(id)
  const { rows } = useStats(game)
  return picks.map(([pick, label]) => (
    <a key={label} href={game.liveUrl} target="_blank" rel="noopener noreferrer">
      <strong>{rows.find(([name]) => name === pick)?.[1] ?? '—'}</strong>
      <span>{label}</span>
    </a>
  ))
}

function PlayerCard({ t }) {
  return (
    <header className="gp-player">
      <div className="gp-id">
        <div className="gp-avatar" aria-hidden="true">TN</div>
        <div>
          <p>{t('games.label')}</p>
          <h1>TfxNexus</h1>
          <p>{t('games.intro')}</p>
        </div>
      </div>
      <section>
        <h2>{t('games.group.osu')}</h2>
        <div className="gp-heads gp-main"><Figures id="osu" picks={[['Global rank', t('games.head.osu')], ['Country rank', t('games.head.country')], ['PP', 'pp'], ['Accuracy', t('games.head.acc')]]} /></div>
      </section>
      <section>
        <h2>{t('games.group.ladders')}</h2>
        <div className="gp-heads">
          <Figures id="fortnite" picks={[['Peak Rank', 'Fortnite']]} />
          <Figures id="draftout" picks={[['ELO', 'Draftout ELO']]} />
          <Figures id="minecraft" picks={[['Rank', 'MCSR Ranked']]} />
          <Figures id="chess" picks={[['Bullet', 'Chess bullet'], ['Blitz', 'Chess blitz']]} />
          <Figures id="youtube" picks={[['Subscribers', t('games.head.youtube')]]} />
        </div>
      </section>
      <section>
        <h2>{t('games.group.levels')}</h2>
        <div className="gp-chips">
          {['genshin', 'hsr', 'zzz', 'arknights'].map(id => {
            const g = byId(id)
            return <a key={id} href={g.liveUrl} target="_blank" rel="noopener noreferrer" style={{ '--c': g.themeColor }}>{g.title}<b>{g.stats.value}</b></a>
          })}
        </div>
      </section>
    </header>
  )
}

function Card({ game, t }) {
  const { rows, state } = useStats(game)
  return (
    <article className={`gp-card ${game.id === 'osu' ? 'gp-wide' : ''}`} style={{ '--c': game.themeColor }}>
      <div className="gp-art">
        <img src={game.imageUrl} alt="" loading="lazy" decoding="async" />
        {game.characterImage && <img className="gp-char" src={game.characterImage} alt={game.characterName} loading="lazy"
          onError={e => { e.currentTarget.style.display = 'none' }} />}
        <span className="gp-tag">{t(`projects.sub.${game.subcategory}`)}</span>
      </div>
      <div className="gp-body">
        <h2>
          {/* Stretched link: the whole card opens the profile. */}
          <a href={game.liveUrl} target="_blank" rel="noopener noreferrer">{game.title}<i aria-hidden="true">↗</i></a>
        </h2>
        <p>{game.description}</p>
        {rows.length > 0 ? (
          <dl>{rows.map(([label, value]) => <div key={label}><dt>{t(`stat.${label}`)}</dt><dd>{value}</dd></div>)}</dl>
        ) : <p className="gp-note">{t(state === 'loading' ? 'card.loading' : 'card.offline')}</p>}
        {state && rows.length > 0 && <small className={`gp-state ${state}`}>{t(`games.state.${state}`)}</small>}
      </div>
    </article>
  )
}

export function GamesPage() {
  const { t, lang } = useLanguage()
  const [filter, setFilter] = useState('All')
  const filters = ['All', ...new Set(games.map(g => g.subcategory))]
  const shown = games.filter(g => filter === 'All' || g.subcategory === filter)
  return (
    <div className="gp">
      <PlayerCard t={t} />
      <StatGraphs t={t} />
      <div className="gp-filters">
        {filters.map(f => <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>{t(`projects.sub.${f}`)}</button>)}
      </div>
      <div className="gp-grid">{shown.map(g => <Card key={g.id} game={localizeProject(g, lang)} t={t} />)}</div>
    </div>
  )
}
