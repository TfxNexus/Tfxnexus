import { useEffect, useRef, useState } from 'react'

const ROUND_MS = 20000
const SPAWN_MS = 750
const APPROACH_MS = 1000
const LIFE_MS = 1300

// A 20 second osu!-style warm-up. Hit each circle as its ring closes.
export function HitCircleGame() {
  const [phase, setPhase] = useState('idle')
  const [circles, setCircles] = useState([])
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(0)
  const [best, setBest] = useState(0)
  const [judge, setJudge] = useState('')
  const alive = useRef(new Set())
  const comboRef = useRef(0)
  const scoreRef = useRef(0)
  const idRef = useRef(0)

  useEffect(() => {
    if (phase !== 'playing') return
    const timers = new Set()
    const spawn = setInterval(() => {
      const id = ++idRef.current
      alive.current.add(id)
      const circle = { id, x: 12 + Math.random() * 76, y: 14 + Math.random() * 72, t0: performance.now() }
      setCircles(c => [...c, circle])
      const t = setTimeout(() => {
        if (!alive.current.delete(id)) return
        comboRef.current = 0
        setCombo(0)
        setJudge('Miss')
        setCircles(c => c.filter(k => k.id !== id))
      }, LIFE_MS)
      timers.add(t)
    }, SPAWN_MS)
    const end = setTimeout(() => {
      setPhase('done')
      setCircles([])
      setBest(b => Math.max(b, scoreRef.current))
    }, ROUND_MS)
    return () => { clearInterval(spawn); clearTimeout(end); timers.forEach(clearTimeout) }
  }, [phase])

  const start = () => {
    alive.current.clear()
    comboRef.current = 0; scoreRef.current = 0
    setScore(0); setCombo(0); setJudge(''); setCircles([]); setPhase('playing')
  }

  const hit = (c, e) => {
    if (!alive.current.delete(c.id)) return
    const dt = Math.abs(e.timeStamp - c.t0 - APPROACH_MS)
    const [pts, label] = dt < 120 ? [300, '300'] : dt < 260 ? [100, '100'] : dt < 420 ? [50, '50'] : [0, 'Miss']
    comboRef.current = pts ? comboRef.current + 1 : 0
    scoreRef.current += Math.round(pts * (1 + comboRef.current * 0.05))
    setScore(scoreRef.current); setCombo(comboRef.current); setJudge(label)
    setCircles(cs => cs.filter(k => k.id !== c.id))
  }

  return (
    <div
      className="hidden xl:block absolute right-8 top-1/2 -translate-y-1/2 w-[300px] h-[320px] border backdrop-blur-sm"
      style={{ borderColor: 'var(--border-hairline-strong)', background: 'var(--glass)' }}
    >
      <div className="absolute top-0 inset-x-0 flex justify-between px-3 py-2 font-mono-label text-xs" style={{ color: 'var(--text-secondary)' }}>
        <span>{score.toLocaleString()}</span>
        <span aria-live="polite" style={{ color: 'var(--accent-dev)' }}>{judge}</span>
        <span>{combo}x</span>
      </div>

      {circles.map(c => (
        <button
          key={c.id}
          type="button"
          aria-label="Hit circle"
          onPointerDown={e => hit(c, e)}
          className="absolute w-14 h-14 -ml-7 -mt-7 rounded-full border-2 flex items-center justify-center"
          style={{ left: `${c.x}%`, top: `${c.y}%`, borderColor: 'var(--accent-dev)', background: 'var(--accent-dev-dim)' }}
        >
          <span
            className="absolute inset-0 rounded-full border-2 pointer-events-none"
            style={{ borderColor: 'var(--text-primary)', animation: `approach ${APPROACH_MS}ms linear forwards` }}
          />
        </button>
      ))}

      {phase !== 'playing' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-6">
          {phase === 'done' && (
            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
              Score {score.toLocaleString()}<br />
              <span style={{ color: 'var(--text-muted)' }}>Best {best.toLocaleString()}</span>
            </p>
          )}
          {phase === 'idle' && (
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Click each circle as the white ring closes on it.
            </p>
          )}
          <button
            type="button"
            onClick={start}
            className="px-5 py-2.5 font-mono-label text-xs"
            style={{ background: 'var(--accent-dev)', color: 'var(--on-accent)' }}
          >
            {phase === 'done' ? 'Play again' : 'Play 20s round'}
          </button>
        </div>
      )}
    </div>
  )
}
