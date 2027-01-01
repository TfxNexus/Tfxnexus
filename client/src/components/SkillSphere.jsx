import { useEffect, useMemo, useRef } from 'react'
import { useLanguage } from '../i18n/context'

const R_MAX = 135

// Drag to spin. Hover or focus a skill to highlight the projects that use it.
export function SkillSphere({ skills, active, onActive }) {
  const { t } = useLanguage()
  const pts = useMemo(() => skills.map((skill, i) => {
    const y = 1 - (i / Math.max(1, skills.length - 1)) * 2
    const r = Math.sqrt(1 - y * y)
    const th = i * 2.399963
    return { skill, x: Math.cos(th) * r, y, z: Math.sin(th) * r }
  }), [skills])

  const st = useRef({ ax: 0.35, ay: 0, vx: 0, vy: 0.005, drag: false, hover: false, lx: 0, ly: 0 })
  const els = useRef([])
  const boxRef = useRef(null)

  useEffect(() => {
    const base = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.005
    let raf
    let R = R_MAX
    const fit = () => { R = Math.max(70, Math.min(R_MAX, (boxRef.current?.clientWidth ?? 420) / 2 - 56)) }
    fit()
    window.addEventListener('resize', fit)
    const tick = () => {
      const s = st.current
      if (!s.drag) {
        s.vx *= 0.95
        s.vy += ((s.hover ? 0 : base) - s.vy) * 0.04
        s.ax += s.vx
        s.ay += s.vy
      }
      const cx = Math.cos(s.ax), sx = Math.sin(s.ax), cy = Math.cos(s.ay), sy = Math.sin(s.ay)
      pts.forEach((p, i) => {
        const el = els.current[i]
        if (!el) return
        const x1 = p.x * cy + p.z * sy
        const z1 = -p.x * sy + p.z * cy
        const y2 = p.y * cx - z1 * sx
        const z2 = p.y * sx + z1 * cx
        const f = 520 / (520 - z2 * R)
        el.style.transform = `translate(-50%,-50%) translate(${x1 * R * f}px,${y2 * R * f}px) scale(${f})`
        el.style.opacity = 0.92 + 0.08 * (z2 + 1) / 2 // keeps back labels readable
        el.style.zIndex = Math.round(z2 * 100 + 100)
      })
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', fit) }
  }, [pts])

  const down = e => {
    Object.assign(st.current, { drag: true, lx: e.clientX, ly: e.clientY })
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }
  const move = e => {
    const s = st.current
    if (!s.drag) return
    const dx = e.clientX - s.lx, dy = e.clientY - s.ly
    s.lx = e.clientX; s.ly = e.clientY
    s.ay += dx * 0.008; s.ax -= dy * 0.008
    s.vy = dx * 0.008; s.vx = -dy * 0.008
  }
  const up = () => { st.current.drag = false }
  const hover = skill => { st.current.hover = !!skill; onActive(skill) }

  return (
    <div
      ref={boxRef}
      role="group"
      aria-label={t('resume.sphere')}
      className="relative mx-auto select-none cursor-grab active:cursor-grabbing"
      style={{ width: '100%', maxWidth: 420, height: 340, touchAction: 'pan-y' }}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
    >
      {pts.map((p, i) => (
        <button
          key={p.skill}
          type="button"
          ref={el => { els.current[i] = el }}
          onMouseEnter={() => hover(p.skill)} onMouseLeave={() => hover(null)}
          onFocus={() => hover(p.skill)} onBlur={() => hover(null)}
          className="absolute left-1/2 top-1/2 px-2.5 py-1 font-mono-label text-xs border rounded-sm whitespace-nowrap"
          style={{
            color: active === p.skill ? 'var(--on-accent)' : 'var(--accent-dev)',
            background: active === p.skill ? 'var(--accent-dev)' : 'var(--glass)',
            borderColor: 'var(--accent-dev-dim)',
          }}
        >
          {p.skill}
        </button>
      ))}
    </div>
  )
}
