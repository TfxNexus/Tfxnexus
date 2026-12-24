import { achieve } from '../lib/achievements'
import { useEffect, useRef, useState } from 'react'
import { SIZE, island } from '../lib/island'
import { useLanguage } from '../i18n/context'

const COLORS = { water: '#1d5f8a', sand: '#e5cf8f', grass: '#69b34c', forest: '#2f6b3a', rock: '#8b8f98', snow: '#eef4fb', swamp: '#5b6b45', desert: '#d9a95b' }

export function IslandLab() {
  const { t } = useLanguage()
  const [seed, setSeed] = useState(2026)
  const canvas = useRef(null)

  useEffect(() => {
    const ctx = canvas.current.getContext?.('2d')
    if (!ctx) return
    island(seed).forEach((tile, i) => {
      ctx.fillStyle = COLORS[tile]
      ctx.fillRect(i % SIZE, Math.floor(i / SIZE), 1, 1)
    })
  }, [seed])

  const box = { borderColor: 'var(--border-hairline-strong)', background: 'var(--bg-raised)', color: 'var(--text-primary)' }
  return (
    <div className="border rounded-2xl p-5 space-y-4" style={box}>
      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('island.intro')}</p>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <label className="flex items-center gap-2">
          {t('island.seed')}
          <input type="number" value={seed} onChange={e => { achieve('island'); setSeed(Math.trunc(Number(e.target.value)) || 0) }} className="border rounded-lg px-2 py-1.5 w-32" style={box} />
        </label>
        <button type="button" onClick={() => { achieve('island'); setSeed(Math.floor(Math.random() * 1000000)) }} className="px-4 py-1.5 rounded-lg" style={{ background: 'var(--accent-dev)', color: 'var(--on-accent)' }}>
          {t('island.random')}
        </button>
      </div>
      <canvas ref={canvas} width={SIZE} height={SIZE} role="img" aria-label={`${t('island.title')} ${seed}`} className="w-full max-w-md mx-auto aspect-square rounded-xl" style={{ imageRendering: 'pixelated' }} />
      <ul className="flex flex-wrap gap-3 text-xs">
        {Object.entries(COLORS).map(([tile, color]) => (
          <li key={tile} className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm" style={{ background: color }} />{t(`island.${tile}`)}</li>
        ))}
      </ul>
    </div>
  )
}
