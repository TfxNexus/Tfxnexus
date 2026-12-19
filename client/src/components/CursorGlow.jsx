import { useEffect, useRef } from 'react'

// A soft spotlight that follows the mouse. Desktop with a fine pointer only.
export function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const el = ref.current
    if (!fine || calm || !el) return

    let raf = 0
    const move = e => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${e.clientX}px`)
        el.style.setProperty('--my', `${e.clientY}px`)
        el.style.opacity = '1'
      })
    }
    const leave = () => { el.style.opacity = '0' }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none transition-opacity duration-300"
      style={{
        zIndex: 1,
        opacity: 0,
        background: 'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), var(--accent-dev-dim), transparent 70%)',
      }}
    />
  )
}
