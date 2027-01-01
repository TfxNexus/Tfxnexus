import { achieve } from '../lib/achievements'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../i18n/context'

// Published reference counts for two standard test positions.
const POSITIONS = {
  start: { nameKey: 'perft.start', fen: undefined, expected: [20, 400, 8902, 197281, 4865609] },
  kiwipete: { name: 'Kiwipete', fen: 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1', expected: [48, 2039, 97862, 4085603] },
}

export function PerftLab() {
  const { t } = useLanguage()
  const [key, setKey] = useState('start')
  const [depth, setDepth] = useState(4)
  const [rows, setRows] = useState([])
  const [running, setRunning] = useState(false)
  const worker = useRef(null)
  const { fen, expected } = POSITIONS[key]
  const max = expected.length
  const stop = () => { worker.current?.terminate(); worker.current = null; setRunning(false) }
  useEffect(() => () => worker.current?.terminate(), [])

  const run = () => {
    stop(); setRows([]); setRunning(true)
    const w = new Worker(new URL('../engine/perft.worker.js', import.meta.url), { type: 'module' })
    const target = Math.min(depth, max)
    w.onmessage = ({ data }) => { setRows(r => [...r, data]); if (data.depth === target) { stop(); achieve('perft') } }
    w.onerror = stop
    worker.current = w
    w.postMessage({ fen, depth: target })
  }

  const box = { borderColor: 'var(--border-hairline-strong)', background: 'var(--bg-raised)', color: 'var(--text-primary)' }
  return (
    <div className="border rounded-2xl p-5 space-y-4" style={box}>
      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{t('perft.intro')}</p>
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <select aria-label={t('perft.position')} value={key} onChange={e => { stop(); setRows([]); setKey(e.target.value) }} className="border rounded-lg px-2 py-1.5" style={box}>
          {Object.entries(POSITIONS).map(([id, p]) => <option key={id} value={id}>{p.nameKey ? t(p.nameKey) : p.name}</option>)}
        </select>
        <label className="flex items-center gap-2">
          {t('perft.depth')} {Math.min(depth, max)}
          <input type="range" min="1" max={max} value={Math.min(depth, max)} onChange={e => setDepth(Number(e.target.value))} />
        </label>
        <button type="button" onClick={running ? stop : run} className="px-4 py-1.5 rounded-lg" style={{ background: 'var(--accent-dev)', color: 'var(--on-accent)' }}>
          {running ? t('perft.stop') : t('perft.run')}
        </button>
      </div>
      <ol className="space-y-2" aria-live="polite">
        {rows.map(r => (
          <li key={r.depth} className="text-sm">
            <div className="flex justify-between gap-3 tabular-nums">
              <span>{t('perft.depth')} {r.depth}</span>
              <b>{r.nodes.toLocaleString()} {r.nodes === expected[r.depth - 1] ? '✓' : '✗'}</b>
              <span style={{ color: 'var(--text-muted)' }}>{Math.round(r.ms)} ms</span>
            </div>
            {/* Log scale, or the shallow depths would be invisible. */}
            <div className="h-2 rounded-full mt-1" style={{ width: `${(Math.log10(r.nodes) / Math.log10(expected.at(-1))) * 100}%`, background: 'var(--accent-dev)' }} />
          </li>
        ))}
      </ol>
      {running && <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{t('card.loading')}</p>}
    </div>
  )
}
