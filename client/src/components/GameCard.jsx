import { motion } from 'framer-motion'
import { Gamepad2 } from 'lucide-react'
import { useFetch } from '../hooks/useFetch'
import { API_BASE } from '../lib/apiBase'
import { TiltCard } from './TiltCard'

const num = n => (n == null ? null : Number(n).toLocaleString())
const fmtK = n => (n >= 1000 ? `${(n / 1000).toFixed(1)}K` : n)

// Turns each API response into [label, value] rows. Missing values are dropped,
// so a half-working API never renders "#undefined" or "null%".
const ROWS = {
  osu: d => [['Global rank', d.rank != null ? `#${num(d.rank)}` : null], ['Country rank', d.countryRank != null ? `#${num(d.countryRank)}` : null], ['PP', d.pp ? `${num(d.pp)}pp` : null], ['Accuracy', d.accuracy ? `${d.accuracy}%` : null]],
  draftout: d => [['Peak ELO', d.elo], ['Win rate', d.winRate != null ? `${d.winRate}%` : null], ['Best streak', d.bestStreak]],
  chess: d => [['Rapid', d.rapid], ['Blitz', d.blitz], ['Bullet', d.bullet]],
  clashroyale: d => [['Trophies', num(d.trophies)], ['Best', num(d.bestTrophies)], ['Wins', num(d.wins)], ['Level', d.level]],
  clashofclans: d => [['Town Hall', d.townHallLevel ? `TH${d.townHallLevel}` : null], ['Trophies', num(d.trophies)], ['Best', num(d.bestTrophies)], ['War stars', num(d.warStars)]],
  youtube: d => [['Subscribers', d.subscribers != null ? fmtK(d.subscribers) : null], ['Videos', d.videos], ['Views', d.views != null ? fmtK(d.views) : null]],
}

function Badge({ state }) {
  const live = state === 'Live'
  return (
    <span className="flex items-center gap-1 font-mono-label text-xs" style={{ color: live ? 'var(--accent-game)' : 'var(--game-muted)' }}>
      <span className={`w-1.5 h-1.5 rounded-full ${live ? 'animate-pulse' : ''}`} style={{ background: 'currentColor' }} />
      {state}
    </span>
  )
}

function Stat({ label, value }) {
  return (
    <div className="px-2 py-1.5 text-center border" style={{ borderColor: 'var(--accent-game-border)', background: 'var(--game-overlay)' }}>
      <p className="text-sm font-bold leading-none" style={{ color: 'var(--game-title)' }}>{value}</p>
      <p className="font-mono-label text-xs mt-1" style={{ color: 'var(--game-label)' }}>{label}</p>
    </div>
  )
}

function LiveBlock({ stats, url }) {
  const { data, loading, error } = useFetch(`${API_BASE}/api/stats/${stats.type}`)
  const fresh = !error && data
    ? (ROWS[stats.type]?.(data) ?? []).filter(([, v]) => v != null && v !== '' && !Number.isNaN(v))
    : []
  const saved = (stats.fallback ?? []).map(r => [r.label, r.value])
  const rows = fresh.length ? fresh : saved
  const state = fresh.length ? 'Live' : loading ? 'Updating' : 'Saved'

  return (
    <div className="mt-2">
      <div className="flex items-center justify-between mb-1">
        <span className="font-mono-label text-xs" style={{ color: 'var(--game-label)' }}>Stats</span>
        {(rows.length > 0 || !loading) && rows.length > 0 && <Badge state={state} />}
      </div>
      {rows.length > 0 ? (
        <div className={`grid gap-1.5 ${rows.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`} title={state === 'Saved' ? 'Live stats are unavailable, showing the last saved numbers' : undefined}>
          {rows.map(([label, value]) => <Stat key={label} label={label} value={value} />)}
        </div>
      ) : (
        <p className="text-xs" style={{ color: 'var(--game-muted)' }}>
          {loading ? 'Loading...' : 'Live stats are offline right now.'}
          {!loading && url && (
            <> <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-game)' }}>View profile</a></>
          )}
        </p>
      )}
    </div>
  )
}

function LiveStats({ stats, url }) {
  if (!stats) return null
  if (!stats.live) {
    return (
      <div className="mt-2 px-3 py-2 flex items-center justify-between border" style={{ borderColor: 'var(--accent-game-border)', background: 'var(--game-overlay)' }}>
        <span className="font-mono-label text-xs" style={{ color: 'var(--game-label)' }}>{stats.label}</span>
        <span className="text-sm font-bold" style={{ color: 'var(--game-title)' }}>{stats.value}</span>
      </div>
    )
  }
  return <LiveBlock stats={stats} url={url} />
}

export function GameCard({ project, index = 0 }) {
  const { title, description, imageUrl, liveUrl, stats, characterImage, characterName } = project

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.06, ease: 'easeOut' }}
      className="h-full"
      style={{ perspective: 1000 }}
    >
      <TiltCard
        max={6}
        className="panel-clip halftone-bg border flex flex-col h-full group"
        style={{ background: 'var(--accent-game-bg)', borderColor: 'var(--accent-game-border)' }}
      >
      {/* Top accent line */}
      <div className="h-1 w-full" style={{ background: 'var(--accent-game)' }} />

      {/* Image */}
      <div className="relative w-full h-36 overflow-hidden flex-shrink-0 flex items-center justify-center" style={{ background: 'var(--game-overlay)' }}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className="max-h-full max-w-[80%] object-contain group-hover:scale-105 transition-transform duration-500"
            onError={e => { e.target.style.display = 'none' }}
          />
        ) : (
          <Gamepad2 size={40} strokeWidth={1.5} style={{ color: 'var(--accent-game)', opacity: 0.4 }} />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, var(--accent-game-bg), transparent)' }} />

        {characterImage && (
          <div className="absolute bottom-1 right-2 z-10">
            <img
              src={characterImage}
              alt={characterName}
              className="h-14 w-auto object-contain"
              onError={e => { e.target.style.display = 'none' }}
              title={characterName}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative flex-1 flex flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-bold italic leading-snug" style={{ color: 'var(--game-title)' }}>
            {title}
          </h3>
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono-label text-xs transition-colors flex-shrink-0 mt-0.5"
              style={{ color: 'var(--accent-game)' }}
            >
              Visit →
            </a>
          )}
        </div>

        <p className="text-xs leading-relaxed" style={{ color: 'var(--game-text)' }}>{description}</p>

        <LiveStats stats={stats} url={liveUrl} />
      </div>
      </TiltCard>
    </motion.div>
  )
}