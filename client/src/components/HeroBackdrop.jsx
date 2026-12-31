import { Suspense, lazy, useEffect, useState, useSyncExternalStore } from 'react'
import { isCapableDevice, whenIdle } from '../lib/capability'

// The 3D chunk is about 720 kB (190 kB compressed), so it is only requested on capable devices, only
// when the person has not asked for reduced motion, and only once the browser is idle.
const Scene3D = lazy(() => import('./Scene3D'))

const QUERY = '(prefers-reduced-motion: reduce)'
const subscribeMotion = cb => {
  const mq = window.matchMedia(QUERY)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const motionSnapshot = () => window.matchMedia(QUERY).matches

// Static stand-in for the tunnel. Inline SVG so it follows the light and dark tokens.
function StaticHero() {
  const rings = [620, 470, 340, 230, 140, 70]
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="fixed inset-0 w-full h-full pointer-events-none opacity-30 dark:opacity-45"
      style={{ zIndex: -1 }}
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="hero-static-glow" cx="68%" cy="38%" r="55%">
          <stop offset="0%" stopColor="var(--accent-dev)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--accent-dev)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#hero-static-glow)" />
      {rings.map((r, i) => (
        <ellipse
          key={r}
          cx="1090"
          cy="340"
          rx={r * 1.55}
          ry={r}
          fill="none"
          stroke="var(--accent-dev)"
          strokeWidth="2"
          strokeOpacity={0.12 + i * 0.1}
        />
      ))}
    </svg>
  )
}

export function HeroBackdrop() {
  const reduced = useSyncExternalStore(subscribeMotion, motionSnapshot, () => false)
  const [capable, setCapable] = useState(() => isCapableDevice())
  const [idle, setIdle] = useState(false)

  useEffect(() => {
    if (!capable || reduced) return undefined
    return whenIdle(() => setIdle(true))
  }, [capable, reduced])

  if (!capable || reduced) return <StaticHero />
  if (!idle) return null
  return (
    <Suspense fallback={null}>
      <Scene3D onFail={() => setCapable(false)} />
    </Suspense>
  )
}
