import { useEffect, useRef } from 'react'

// Holographic globe with orbit rings, drawn on a 2D canvas. Follows the pointer.
export function HoloCore() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext?.('2d')
    if (!ctx) return
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const dots = Array.from({ length: 420 }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / 420, r = Math.sqrt(1 - y * y), a = i * 2.39996
      return [Math.cos(a) * r, y, Math.sin(a) * r]
    })
    const ring = (radius, tilt) => Array.from({ length: 140 }, (_, i) => {
      const a = (i / 140) * Math.PI * 2, x = Math.cos(a) * radius, z = Math.sin(a) * radius
      return [x, z * Math.sin(tilt), z * Math.cos(tilt)]
    })
    const rings = [ring(1.3, 0.35), ring(1.5, -0.8), ring(1.7, 1.25)]
    let frame, visible = false, mx = 0, my = 0
    const move = e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5 }
    const draw = time => {
      const size = canvas.clientWidth, dpr = Math.min(devicePixelRatio || 1, 2)
      if (canvas.width !== size * dpr) canvas.width = canvas.height = size * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)
      const t = still ? 0 : time / 1000
      const project = ([x, y, z], spin) => {
        const a = t * spin + mx * 1.5, b = 0.35 + my
        const x1 = x * Math.cos(a) - z * Math.sin(a), z1 = x * Math.sin(a) + z * Math.cos(a)
        const y2 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b)
        const k = (size * 0.27 * 3.5) / (3.5 - z2)
        return [size / 2 + x1 * k, size / 2 + y2 * k, (z2 + 1.7) / 3.4]
      }
      const paint = (points, spin, color, dot) => {
        ctx.fillStyle = color
        for (const p of points) {
          const [x, y, depth] = project(p, spin)
          ctx.globalAlpha = Math.max(0.12, Math.min(1, depth))
          ctx.fillRect(x, y, dot * (0.5 + depth), dot * (0.5 + depth))
        }
      }
      paint(dots, 0.25, '#22d3ee', 2)
      rings.forEach((r, i) => paint(r, (i % 2 ? -1 : 1) * (0.35 + i * 0.15), i === 1 ? '#f472b6' : '#a78bfa', 1.8))
      // Scan line sweeping the globe.
      ctx.globalAlpha = 0.35
      ctx.fillStyle = '#22d3ee'
      ctx.fillRect(size * 0.15, size * (0.25 + ((t * 0.18) % 0.5)), size * 0.7, 1.5)
      if (!still && visible) frame = requestAnimationFrame(draw)
    }
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      if (visible) frame = requestAnimationFrame(draw)
    })
    seen.observe(canvas)
    addEventListener('pointermove', move)
    return () => { seen.disconnect(); cancelAnimationFrame(frame); removeEventListener('pointermove', move) }
  }, [])
  return <canvas ref={ref} aria-hidden="true" className="w-full max-w-md aspect-square mx-auto" style={{ filter: 'drop-shadow(0 0 14px rgba(34,211,238,.55))' }} />
}
