// Device checks for the 3D hero. Kept free of React and three.js so HomePage can
// decide BEFORE downloading the 3D chunk. Every function takes an optional `env`
// so tests can pass fakes.

const defaultEnv = () =>
  typeof window === 'undefined'
    ? {}
    : { matchMedia: window.matchMedia?.bind(window), navigator: window.navigator, WebGL2RenderingContext: window.WebGL2RenderingContext }

export function prefersReducedMotion(env = defaultEnv()) {
  return Boolean(env.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
}

// Weak CPU or memory, Save-Data, a slow connection, or reduced-data preference.
export function isLowPower(env = defaultEnv()) {
  const nav = env.navigator || {}
  if ((nav.hardwareConcurrency || 8) <= 2) return true
  if (nav.deviceMemory && nav.deviceMemory <= 2) return true
  const conn = nav.connection
  if (conn?.saveData) return true
  if (conn && ['slow-2g', '2g'].includes(conn.effectiveType)) return true
  if (env.matchMedia?.('(prefers-reduced-data: reduce)').matches) return true
  return false
}

// Only asks if the browser knows WebGL 2. Making a real context here froze the page for up to
// half a second, so Scene3D does that once, later, and reports back if it fails.
export function hasWebGL(env = defaultEnv()) {
  return Boolean(env.WebGL2RenderingContext)
}

// Hardware and network only. Motion preference is tracked live by the caller.
export function isCapableDevice(env = defaultEnv()) {
  return !isLowPower(env) && hasWebGL(env)
}

// Runs `fn` when the browser is idle so the scene never competes with first paint.
export function whenIdle(fn, timeout = 2000) {
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(fn, { timeout })
    return () => window.cancelIdleCallback(id)
  }
  const id = window.setTimeout(fn, 300)
  return () => window.clearTimeout(id)
}
