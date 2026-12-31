import { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot, events, extend, useFrame, useThree } from '@react-three/fiber'
import {
  BoxGeometry, Color, DirectionalLight, Fog, Group, HemisphereLight, InstancedMesh, LatheGeometry, Mesh,
  MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, Object3D, OctahedronGeometry, SphereGeometry, TorusGeometry, Vector2,
} from 'three'

// Only the parts used here are registered. <Canvas> would pull in all of three.js.
extend({
  BoxGeometry, DirectionalLight, Fog, Group, HemisphereLight, InstancedMesh, LatheGeometry, Mesh,
  MeshBasicMaterial, MeshLambertMaterial, MeshStandardMaterial, OctahedronGeometry, SphereGeometry, TorusGeometry,
})

// The home page flies through one long world: a warp of stars and osu! rings on
// arrival, then pieces from the three games (chess, ore, voxel islands) floating
// over an endless chessboard while scrolling.
const FOV = 60
const TAN = Math.tan((FOV / 2) * Math.PI / 180)
const DEPTH = 170
const START_Z = 70 // the camera begins this far back and flies in to z = 0
const INTRO = 2.4 // seconds
const STEP = 9.5 // distance between two passing objects

const PALETTE = {
  dark: { bg: '#110E16', dev: '#8FA8FF', game: '#FF66AA', white: '#E9E2F5', dark: '#5B4A78', star: '#C9D4FF', tileA: '#181321', tileB: '#33264F' },
  light: { bg: '#F7F4FA', dev: '#5A72EA', game: '#E8559A', white: '#FFFFFF', dark: '#8E7FB0', star: '#5A72EA', tileA: '#FFFFFF', tileB: '#D9CDEE' },
}
const ORE = ['#FFB84D', '#49D6C8', '#A97BFF']
const KINDS = ['king', 'ore', 'island', 'rook', 'hit', 'pawn', 'ore', 'island', 'hit']
const dummy = new Object3D()
const easeOut = x => 1 - (1 - x) ** 4
const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

// Seeded random so the layout is the same on every visit
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Chess pieces are turned on a lathe, like real ones.
const PROFILES = {
  pawn: [[0, 0], [0.62, 0], [0.62, 0.14], [0.48, 0.24], [0.42, 0.36], [0.22, 0.62], [0.17, 1], [0.34, 1.08], [0.34, 1.15], [0.2, 1.2], [0.32, 1.34], [0.35, 1.5], [0.28, 1.68], [0, 1.8]],
  rook: [[0, 0], [0.7, 0], [0.7, 0.16], [0.54, 0.28], [0.48, 0.42], [0.34, 0.7], [0.31, 1.35], [0.5, 1.5], [0.5, 1.9], [0.36, 1.9], [0.36, 1.72], [0, 1.72]],
  king: [[0, 0], [0.74, 0], [0.74, 0.16], [0.56, 0.3], [0.5, 0.46], [0.28, 0.85], [0.21, 1.6], [0.44, 1.7], [0.44, 1.78], [0.24, 1.84], [0.42, 2.3], [0.36, 2.4], [0, 2.52]],
}

function Piece({ kind, color }) {
  const points = useMemo(() => PROFILES[kind].map(([x, y]) => new Vector2(x, y)), [kind])
  const mat = <meshStandardMaterial color={color} roughness={0.32} metalness={0.15} />
  return (
    <group position={[0, -1.1, 0]}>
      <mesh><latheGeometry args={[points, 40]} />{mat}</mesh>
      {kind === 'king' && (
        <>
          <mesh position={[0, 2.76, 0]}><boxGeometry args={[0.13, 0.56, 0.13]} />{mat}</mesh>
          <mesh position={[0, 2.82, 0]}><boxGeometry args={[0.42, 0.13, 0.13]} />{mat}</mesh>
        </>
      )}
    </group>
  )
}

function Ore({ color }) {
  const shards = [[0, 0, 0, 0, 1], [0.6, -0.35, 0.2, -0.5, 0.62], [-0.55, -0.4, 0.1, 0.55, 0.7], [0.1, -0.5, 0.55, 0.2, 0.5]]
  return shards.map(([x, y, z, lean, s]) => (
    <mesh key={x} position={[x, y, z]} rotation={[0, x * 3, lean]} scale={[0.5 * s, 1.35 * s, 0.5 * s]}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.28} roughness={0.18} metalness={0.1} flatShading />
    </mesh>
  ))
}

const ISLAND = (() => {
  const out = []
  for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) {
    const d = Math.abs(x) + Math.abs(z)
    if (d > 3) continue
    out.push([x, 0, z, d === 3 ? '#F0D38A' : '#6CC24A'])
    for (let y = 1; y <= 2 - Math.floor(d / 2); y++) out.push([x, -y, z, '#8A5A3C'])
  }
  for (let y = 1; y <= 2; y++) out.push([0, y, 0, '#7A4B2C'])
  for (const [x, y, z] of [[0, 3, 0], [1, 3, 0], [-1, 3, 0], [0, 3, 1], [0, 3, -1], [0, 4, 0]]) out.push([x, y, z, '#2F8F4E'])
  return out
})()

function Island() {
  const ref = useRef()
  useEffect(() => {
    const c = new Color()
    ISLAND.forEach(([x, y, z, color], i) => {
      dummy.position.set(x, y, z)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.setScalar(1)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
      ref.current.setColorAt(i, c.set(color))
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.instanceColor.needsUpdate = true
  }, [])
  return (
    <instancedMesh ref={ref} args={[null, null, ISLAND.length]} scale={0.42} frustumCulled={false}>
      <boxGeometry />
      <meshStandardMaterial roughness={0.85} />
    </instancedMesh>
  )
}

// osu! hit circle with its approach circle closing in
function Hit({ color, phase }) {
  const approach = useRef()
  useFrame(({ clock }) => {
    const k = (clock.elapsedTime * 0.4 + phase) % 1
    approach.current.scale.setScalar(2.6 - 1.6 * k)
    approach.current.material.opacity = k
  })
  return (
    <>
      <mesh><torusGeometry args={[1.1, 0.13, 16, 72]} /><meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} roughness={0.3} /></mesh>
      <mesh><sphereGeometry args={[0.36, 28, 20]} /><meshStandardMaterial color={color} roughness={0.25} /></mesh>
      <mesh ref={approach}><torusGeometry args={[1.1, 0.035, 8, 72]} /><meshBasicMaterial color={color} transparent depthWrite={false} /></mesh>
    </>
  )
}

// First screen, placed by hand in the gaps around the text and project windows.
// x and y are screen positions from -1 to 1, d is the distance from the camera.
const HERO_WIDE = [
  { kind: 'king', x: 0.1, y: 0.5, d: 15, size: 1.45, spin: -0.3 },
  { kind: 'ore', x: -0.2, y: 0.66, d: 17, size: 1, spin: 0.4, ore: ORE[1] },
  { kind: 'island', x: 0.05, y: -0.76, d: 14, size: 1.15, spin: 0.1 },
  { kind: 'hit', x: -0.95, y: 0.52, d: 13, size: 0.9 },
  { kind: 'ore', x: 0.93, y: 0.62, d: 12, size: 1.15, spin: -0.4, ore: ORE[2] },
  { kind: 'pawn', x: -0.94, y: -0.72, d: 13, size: 1.2, spin: 0.35 },
  { kind: 'rook', x: 0.95, y: -0.7, d: 11, size: 1.1, spin: -0.25 },
]
const HERO_NARROW = [
  { kind: 'king', x: 0.62, y: 0.52, d: 17, size: 1.15, spin: -0.3 },
  { kind: 'ore', x: 0.7, y: -0.55, d: 17, size: 0.85, spin: 0.4, ore: ORE[2] },
]

function Objects({ colors, narrow, aspect }) {
  const group = useRef()
  const items = useMemo(() => {
    const rand = rng(2006)
    const hero = (narrow ? HERO_NARROW : HERO_WIDE).map((h, i) => ({
      ...h, hero: true, x: h.x * h.d * TAN * aspect, y: h.y * h.d * TAN, z: -h.d, spin: h.spin || 0, phase: i * 1.7,
    }))
    // Later ones alternate sides. Headings are on the left, so that side stays further out.
    const passing = Array.from({ length: Math.floor((DEPTH - 30) / STEP) }, (_, i) => {
      const side = i % 2 ? -1 : 1
      return {
        kind: KINDS[i % KINDS.length],
        x: side * (side < 0 || narrow ? 18 : 14) * TAN * aspect,
        y: rand() * 7 - 2.5,
        z: -42 - i * STEP,
        size: (1.3 + rand() * 0.5) * (narrow ? 0.7 : 1),
        spin: (rand() - 0.5) * 0.7,
        phase: rand() * 6,
        ore: ORE[i % ORE.length],
      }
    })
    return [...hero, ...passing]
  }, [narrow, aspect])

  useFrame(({ clock, camera }) => {
    const t = clock.elapsedTime
    group.current.children.forEach((o, i) => {
      const it = items[i]
      const d = camera.position.z - it.z
      // They pop up close by, so nothing small drifts behind the text
      const grow = it.hero ? smooth(46, 20, d) : smooth(27, 17, d)
      o.visible = d > 0 && grow > 0
      if (!o.visible) return
      o.scale.setScalar(it.size * grow)
      o.position.y = it.y + Math.sin(t * 0.7 + it.phase) * 0.3
      if (it.kind === 'hit') o.rotation.set(Math.sin(t * 0.5 + it.phase) * 0.35, it.x > 0 ? -0.45 : 0.45, 0)
      else o.rotation.set(0.22 + Math.sin(t * 0.4 + it.phase) * 0.15, t * 0.35 + it.phase, it.spin)
    })
  })

  return (
    <group ref={group}>
      {items.map((it, i) => (
        <group key={i} position={[it.x, it.y, it.z]}>
          {it.kind === 'ore' && <Ore color={it.ore} />}
          {it.kind === 'island' && <Island />}
          {it.kind === 'hit' && <Hit color={i % 2 ? colors.game : colors.dev} phase={it.phase} />}
          {PROFILES[it.kind] && <Piece kind={it.kind} color={it.kind === 'rook' ? colors.dark : colors.white} />}
        </group>
      ))}
    </group>
  )
}

// An endless chessboard. It rolls like water, and coloured rings run through it
// the way approach circles do. Tiles are reused as the camera moves forward.
const TILE = 2.2
function Board({ colors, narrow }) {
  const ref = useRef()
  const cols = narrow ? 20 : 46
  const rows = narrow ? 28 : 36
  const c = useMemo(() => ({
    a: new Color(colors.tileA), b: new Color(colors.tileB),
    dev: new Color(colors.dev), game: new Color(colors.game), out: new Color(),
  }), [colors])
  useFrame(({ clock, camera }) => {
    const t = clock.elapsedTime
    const first = Math.floor(camera.position.z / TILE)
    let i = 0
    for (let r = 0; r < rows; r++) {
      const row = first - r
      const z = row * TILE
      for (let q = 0; q < cols; q++) {
        const col = q - cols / 2
        const x = (col + 0.5) * TILE
        // Text sits on the left (or everywhere on phones), so the light is softer there
        const glow = narrow ? 0.12 : 0.1 + 0.4 * smooth(1, 9, x)
        const dist = Math.hypot(x, z - camera.position.z + 26)
        const ring = Math.max(0, Math.sin(dist * 0.32 - t * 1.5)) ** 10
        const y = -8 + Math.sin(x * 0.17 + t * 0.6) * 0.7 + Math.sin(z * 0.13 - t * 0.4) * 0.8 + ring * 0.9
        dummy.position.set(x, y, z)
        dummy.rotation.set(0, 0, 0)
        dummy.scale.set(TILE * 0.95, 1.4, TILE * 0.95)
        dummy.updateMatrix()
        ref.current.setMatrixAt(i, dummy.matrix)
        c.out.copy((col + row) % 2 ? c.a : c.b).lerp(Math.floor((dist * 0.32 - t * 1.5) / (Math.PI * 2)) % 2 ? c.dev : c.game, ring * glow)
        ref.current.setColorAt(i++, c.out)
      }
    }
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.instanceColor.needsUpdate = true
  })
  return (
    <instancedMesh key={cols} ref={ref} args={[null, null, cols * rows]} frustumCulled={false}>
      <boxGeometry />
      <meshLambertMaterial />
    </instancedMesh>
  )
}

// Stars are lines along the flight path: they stretch with speed, so arriving
// looks like a warp and scrolling gives a sense of motion.
function Stars({ color, count, speed }) {
  const ref = useRef()
  const stars = useMemo(() => {
    const rand = rng(39)
    return Array.from({ length: count }, () => {
      const a = rand() * Math.PI * 2
      const r = 5 + rand() ** 0.6 * 42
      return [Math.cos(a) * r, Math.sin(a) * r, START_Z - rand() * (START_Z + DEPTH + 60), 0.5 + rand()]
    })
  }, [count])
  useFrame(() => {
    const stretch = 1 + Math.min(60, speed.current * 0.55)
    stars.forEach(([x, y, z, s], i) => {
      dummy.position.set(x, y, z)
      dummy.rotation.set(0, 0, 0)
      dummy.scale.set(s, s, s * stretch)
      dummy.updateMatrix()
      ref.current.setMatrixAt(i, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  })
  return (
    <instancedMesh ref={ref} args={[null, null, count]} frustumCulled={false}>
      <boxGeometry args={[0.06, 0.06, 0.12]} />
      <meshBasicMaterial color={color} />
    </instancedMesh>
  )
}

// The gate of rings the camera shoots through on arrival
function Gate({ colors }) {
  return Array.from({ length: 9 }, (_, i) => (
    <mesh key={i} position={[0, 0, START_Z - 8 - i * 6.5]}>
      <torusGeometry args={[6.5 + (i % 3) * 1.4, 0.1, 10, 110]} />
      <meshBasicMaterial color={i % 2 ? colors.dev : colors.game} />
    </mesh>
  ))
}

function World({ mode, playedRef }) {
  const size = useThree(st => st.size)
  const colors = PALETTE[mode]
  const narrow = size.width < 1000
  const speed = useRef(0)
  const start = useRef(null)
  const scroll = useRef(0)

  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scroll.current = max > 0 ? window.scrollY / max : 0
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])

  // The pointer is read from the window because the canvas ignores mouse events
  const pointer = useRef({ x: 0, y: 0 })
  useEffect(() => {
    const on = e => { pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: 1 - (e.clientY / window.innerHeight) * 2 } }
    window.addEventListener('pointermove', on, { passive: true })
    return () => window.removeEventListener('pointermove', on)
  }, [])

  const pos = useRef(0)
  useFrame(({ camera, clock }, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    // Skip the fly-in when the page opens part-way down or was already visited
    if (start.current === null) start.current = playedRef.current || scroll.current > 0.05 ? -INTRO : clock.elapsedTime
    const intro = Math.min(1, (clock.elapsedTime - start.current) / INTRO)
    if (intro === 1) playedRef.current = true

    const k = 1 - Math.exp(-delta * 4)
    pos.current += (-scroll.current * (DEPTH - 30) - pos.current) * k
    const z = pos.current + (1 - easeOut(intro)) * START_Z
    speed.current += (Math.abs(camera.position.z - z) / Math.max(delta, 0.001) - speed.current) * 0.3
    camera.position.z = z
    camera.position.x += (pointer.current.x * 1.6 - camera.position.x) * k
    camera.position.y += (pointer.current.y * 1 - camera.position.y) * k
    camera.rotation.set(camera.position.y * 0.03, -camera.position.x * 0.03, (1 - smooth(0, 1, intro)) * 0.9)
  })

  return (
    <>
      <fog attach="fog" args={[colors.bg, 14, 78]} />
      <hemisphereLight args={['#FFFFFF', colors.dev, mode === 'dark' ? 1.1 : 2]} />
      <directionalLight position={[6, 9, 12]} intensity={mode === 'dark' ? 2 : 2.2} />
      <directionalLight position={[-10, -4, 4]} intensity={1.6} color={colors.game} />
      <Board colors={colors} narrow={narrow} />
      <Gate colors={colors} />
      <Stars color={colors.star} count={narrow ? 350 : 900} speed={speed} />
      <Objects colors={colors} narrow={narrow} aspect={size.width / size.height} />
    </>
  )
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

// A small stand-in for <Canvas>: makes the renderer, follows the window size and cleans up.
function Stage({ visible, onFail, children }) {
  const box = useRef(null)
  const root = useRef(null)
  const gl = useRef(null)
  const failed = useRef(onFail)
  const [size, setSize] = useState(null)

  useEffect(() => {
    const el = box.current
    const measure = () => setSize({ width: el.clientWidth, height: el.clientHeight, top: 0, left: 0 })
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    // A fresh canvas each time, because a closed one can't be used again.
    const canvas = document.createElement('canvas')
    canvas.style.display = 'block'
    el.append(canvas)
    // Made here, once, because it is slow. Without it the still picture is shown instead.
    gl.current = canvas.getContext('webgl2', { alpha: true, antialias: true, depth: true, stencil: false, powerPreference: 'high-performance' })
    if (gl.current) root.current = createRoot(canvas)
    else failed.current?.()
    return () => {
      watch.disconnect()
      root.current?.unmount()
      root.current = null
      canvas.remove()
    }
  }, [])

  useEffect(() => {
    if (!size?.width || !size.height || !root.current) return undefined
    let live = true
    const target = root.current
    target.configure({
      size,
      events,
      dpr: [1, 1.5],
      frameloop: visible ? 'always' : 'never',
      camera: { fov: FOV, position: [0, 0, START_Z], near: 0.1, far: 120 },
      gl: { context: gl.current, antialias: true, alpha: true },
    }).then(() => { if (live) target.render(children) })
      .catch(() => failed.current?.())
    return () => { live = false }
  }, [size, visible, children])

  return <div ref={box} className="w-full h-full" />
}

const readMode = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')
const playedRef = { current: false } // once per visit, not on every return to the home page

export default function Scene3D({ onFail }) {
  const [mode, setMode] = useState(readMode)
  const visible = usePageVisible()

  useEffect(() => {
    const obs = new MutationObserver(() => setMode(readMode()))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])

  return (
    <div aria-hidden="true" className="scene fixed inset-0 pointer-events-none" style={{ zIndex: -1 }}>
      <Stage visible={visible} onFail={onFail}>
        <World mode={mode} playedRef={playedRef} />
      </Stage>
    </div>
  )
}
