import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'

const spring = { stiffness: 220, damping: 22, mass: 0.4 }

export function TiltCard({ children, className = '', style, max = 9 }) {
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, spring)
  const sy = useSpring(py, spring)

  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const gx = useTransform(sx, v => `${v * 100}%`)
  const gy = useTransform(sy, v => `${v * 100}%`)
  const glare = useMotionTemplate`radial-gradient(220px circle at ${gx} ${gy}, rgba(255,255,255,0.10), transparent 65%)`

  const onMove = e => {
    if (e.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }
  const reset = () => { px.set(0.5); py.set(0.5) }

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`relative ${className}`}
      style={{ ...style, rotateX, rotateY, transformPerspective: 900, transformStyle: 'preserve-3d' }}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: glare }}
      />
    </motion.div>
  )
}
