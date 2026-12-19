import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useScroll } from 'framer-motion'
import * as THREE from 'three'

const COUNT = 34
const DEPTH = 150
const FOV = 62
const TAN = Math.tan((FOV / 2) * Math.PI / 180)
const REF = 22 // distance at which rings sit at the screen edge
const CONTENT_PX = 512 // half width of the page's text column (max-w-5xl)

const PALETTE = {
  dark: { bg: '#110E16', dev: '#8FA8FF', game: '#FF66AA' },
  light: { bg: '#F7F4FA', dev: '#3550D6', game: '#D62C7E' },
}
const dummy = new THREE.Object3D()

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// Seeded random so the tunnel layout is stable between renders
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function Tunnel({ reduced, mode }) {
  const { scrollYProgress } = useScroll()
  const hitRef = useRef()
  const approachRef = useRef()
  const size = useThree(st => st.size)
  const aspect = size.width / size.height
  // Fraction of the half-screen taken by the text column; rings stay outside it
  const contentFrac = Math.min(1, CONTENT_PX / (size.width / 2))
  const narrow = contentFrac > 0.8

  const colors = useMemo(() => {
    const p = PALETTE[mode]
    return { bg: new THREE.Color(p.bg), dev: new THREE.Color(p.dev), game: new THREE.Color(p.game) }
  }, [mode])

  // Evenly spaced in depth, alternating left and right, y spread with the golden
  // ratio so no two rings stack or overlap
  const rings = useMemo(() => {
    const rand = rng(2006)
    return Array.from({ length: COUNT }, (_, i) => {
      const side = i % 2 ? 1 : -1
      const f = 0.85 + rand() * 0.3
      const yf = (((i * 0.618) % 1) - 0.5) * 1.5
      return {
        x: side * f * TAN * REF * aspect,
        y: yf * TAN * REF,
        z: -(i / COUNT) * DEPTH,
        size: 0.7 + rand() * 0.5,
        phase: rand() * 4,
      }
    })
  }, [aspect])

  useFrame((state) => {
    const p = scrollYProgress.get()
    const cam = state.camera

    const targetZ = 4 - p * (DEPTH - 12)
    cam.position.z += (targetZ - cam.position.z) * 0.045
    cam.position.x += (state.pointer.x * 0.7 - cam.position.x) * 0.04
    cam.position.y += (state.pointer.y * 0.4 - cam.position.y) * 0.04
    cam.lookAt(cam.position.x * 0.3, cam.position.y * 0.3, cam.position.z - 12)

    // Dev colour for the dev sections, game pink while passing the gaming section
    const game = smooth(0.55, 0.68, p) * (1 - smooth(0.82, 0.95, p))
    const base = new THREE.Color().copy(colors.dev).lerp(colors.game, game)

    const t = reduced ? 0 : state.clock.elapsedTime
    const fadeIn = contentFrac + 0.04
    const c = new THREE.Color()
    rings.forEach((r, i) => {
      const d = cam.position.z - r.z
      const frac = Math.abs(r.x - cam.position.x) / (TAN * d * aspect)
      const vis = d < 3 ? 0 : narrow ? 0.2 : smooth(fadeIn, fadeIn + 0.22, frac)

      dummy.position.set(r.x, r.y, r.z)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.setScalar(r.size)
      dummy.updateMatrix()
      hitRef.current.setMatrixAt(i, dummy.matrix)
      // Fade by blending toward the page background colour
      hitRef.current.setColorAt(i, c.copy(colors.bg).lerp(base, vis))

      const k = (t * 0.3 + r.phase) % 1
      dummy.scale.setScalar(r.size * (3 - 2 * k))
      dummy.updateMatrix()
      approachRef.current.setMatrixAt(i, dummy.matrix)
      approachRef.current.setColorAt(i, c.copy(colors.bg).lerp(base, vis * (0.1 + 0.9 * k * k)))
    })
    for (const m of [hitRef.current, approachRef.current]) {
      m.instanceMatrix.needsUpdate = true
      m.instanceColor.needsUpdate = true
    }
  })

  return (
    <>
      <instancedMesh ref={hitRef} args={[null, null, COUNT]} frustumCulled={false}>
        <torusGeometry args={[1, 0.035, 8, 72]} />
        <meshBasicMaterial depthWrite={false} />
      </instancedMesh>
      <instancedMesh ref={approachRef} args={[null, null, COUNT]} frustumCulled={false}>
        <torusGeometry args={[1, 0.018, 8, 72]} />
        <meshBasicMaterial depthWrite={false} />
      </instancedMesh>
    </>
  )
}

// Skip the tunnel on weak devices and for people who ask for less motion.
function shouldRender() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  if ((navigator.hardwareConcurrency || 8) <= 2) return false
  if (navigator.connection?.saveData) return false
  return true
}

function usePageVisible() {
  const [visible, setVisible] = useState(() => document.visibilityState !== 'hidden')
  useEffect(() => {
    const on = () => setVisible(document.visibilityState !== 'hidden')
    document.addEventListener('visibilitychange', on)
    return () => document.removeEventListener('visibilitychange', on)
  }, [])
  return visible
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

const readMode = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

export default function Scene3D() {
  const reduced = false // reduced-motion users never reach the canvas (see shouldRender)
  const [mode, setMode] = useState(readMode)
  const visible = usePageVisible()

  useEffect(() => {
    const obs = new MutationObserver(() => setMode(readMode()))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])

  if (!shouldRender() || !hasWebGL()) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1, opacity: mode === 'dark' ? 0.6 : 0.5 }}
    >
      <Canvas
        dpr={[1, 1.25]}
        frameloop={visible ? 'always' : 'never'}
        camera={{ fov: FOV, position: [0, 0, 4], near: 0.1, far: 220 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={[PALETTE[mode].bg, 8, 85]} />
        <Tunnel reduced={reduced} mode={mode} />
      </Canvas>
    </div>
  )
}
