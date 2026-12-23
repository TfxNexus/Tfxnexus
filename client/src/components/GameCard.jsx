import { motion } from 'framer-motion'
import { Gamepad2 } from 'lucide-react'
import { useFetch } from '../hooks/useFetch'
import { API_BASE } from '../lib/apiBase'
import { TiltCard } from './TiltCard'
import { ROWS, cleanRows } from '../lib/statRows'
import { useLanguage } from '../i18n/context'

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
  const { t } = useLanguage()
  const { data, loading, error } = useFetch(`${API_BASE}/api/stats/${stats.type}`)
  const fresh = !error && data ? cleanRows(ROWS[stats.type]?.(data) ?? []) : []
  const saved = (stats.fallback ?? []).map(r => [r.label, r.value])
  const rows = fresh.length ? fresh : saved
  const state = fresh.length ? 'Live' : loading ? 'Updating' : 'Saved'

  return (
    <div className="mt-2">
      <div className="flex items-center justify-between mb-1">
        <span className="font-mono-label text-xs" style={{ color: 'var(--game-label)' }}>{t('card.stats')}</span>
        {(rows.length > 0 || !loading) && rows.length > 0 && <Badge state={state} />}
      </div>
      {rows.length > 0 ? (
        <div className={`grid gap-1.5 ${rows.length === 3 ? 'grid-cols-3' : 'grid-cols-2'}`} title={state === 'Saved' ? t('card.saved') : undefined}>
          {rows.map(([label, value]) => <Stat key={label} label={label} value={value} />)}
        </div>
      ) : (
        <p className="text-xs" style={{ color: 'var(--game-muted)' }}>
          {loading ? t('card.loading') : t('card.offline')}
          {!loading && url && (
            <> <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-game)' }}>{t('card.viewProfile')}</a></>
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
      <div className="relative w-full h-40 overflow-hidden flex-shrink-0 flex items-center justify-center" style={{ background: 'var(--game-overlay)' }}>
        {imageUrl ? (
          <img
            src={`/photos/${project.id}.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            onError={e => { if (e.target.dataset.art) e.target.style.display = 'none'; else { e.target.dataset.art = '1'; e.target.src = imageUrl } }}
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
              loading="lazy"
              decoding="async"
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