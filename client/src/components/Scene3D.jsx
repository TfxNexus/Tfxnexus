import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useScroll } from 'framer-motion'
import * as THREE from 'three'

const COUNT = 72
const DEPTH = 150
const BLUE = new THREE.Color('#5B8CFF')
const RED = new THREE.Color('#FF3357')
const dummy = new THREE.Object3D()
const tint = new THREE.Color()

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

function Tunnel({ reduced }) {
  const { scrollYProgress } = useScroll()
  const hitRef = useRef()
  const approachRef = useRef()

  const rings = useMemo(() => {
    const rand = rng(2006)
    return Array.from({ length: COUNT }, (_, i) => {
      const angle = rand() * Math.PI * 2
      const radius = 6 + rand() * 9 // keeps the centre clear for page content
      return {
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius * 0.65,
        z: -(i / COUNT) * DEPTH,
        size: 0.9 + rand() * 1.1,
        phase: rand() * 4,
      }
    })
  }, [])

  useFrame((state) => {
    const p = scrollYProgress.get()
    const cam = state.camera

    // Fly forward with scroll, drift toward the pointer
    const targetZ = 4 - p * (DEPTH - 12)
    cam.position.z += (targetZ - cam.position.z) * 0.07
    cam.position.x += (state.pointer.x * 1.8 - cam.position.x) * 0.04
    cam.position.y += (state.pointer.y * 1.1 - cam.position.y) * 0.04
    cam.lookAt(cam.position.x * 0.3, cam.position.y * 0.3, cam.position.z - 12)

    // Blue for the dev sections, red while passing the gaming section
    const red = smooth(0.55, 0.68, p) * (1 - smooth(0.82, 0.95, p))
    const base = tint.copy(BLUE).lerp(RED, red).clone()

    const t = reduced ? 0 : state.clock.elapsedTime
    rings.forEach((r, i) => {
      dummy.position.set(r.x, r.y, r.z)
      dummy.rotation.set(0, 0, 0)

      dummy.scale.setScalar(r.size)
      dummy.updateMatrix()
      hitRef.current.setMatrixAt(i, dummy.matrix)
      hitRef.current.setColorAt(i, base)

      // Approach ring shrinks onto the hit circle, like osu!
      const k = (t * 0.55 + r.phase) % 1
      dummy.scale.setScalar(r.size * (3 - 2 * k))
      dummy.updateMatrix()
      approachRef.current.setMatrixAt(i, dummy.matrix)
      approachRef.current.setColorAt(i, tint.copy(base).multiplyScalar(0.1 + 0.9 * k * k))
    })
    for (const m of [hitRef.current, approachRef.current]) {
      m.instanceMatrix.needsUpdate = true
      m.instanceColor.needsUpdate = true
    }
  })

  const material = (
    <meshBasicMaterial transparent blending={THREE.AdditiveBlending} depthWrite={false} />
  )

  return (
    <>
      <instancedMesh ref={hitRef} args={[null, null, COUNT]} frustumCulled={false}>
        <torusGeometry args={[1, 0.05, 8, 72]} />
        {material}
      </instancedMesh>
      <instancedMesh ref={approachRef} args={[null, null, COUNT]} frustumCulled={false}>
        <torusGeometry args={[1, 0.018, 8, 72]} />
        {material}
      </instancedMesh>
    </>
  )
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

export default function Scene3D() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!hasWebGL()) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1, opacity: 0.85 }}
    >
      <Canvas
        dpr={[1, 1.75]}
        frameloop={reduced ? 'demand' : 'always'}
        camera={{ fov: 62, position: [0, 0, 4], near: 0.1, far: 220 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#0B0B0F', 8, 85]} />
        <Tunnel reduced={reduced} />
      </Canvas>
    </div>
  )
}
