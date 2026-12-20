// Device checks for the 3D hero. Kept free of React and three.js so HomePage can
// decide BEFORE downloading the 3D chunk. Every function takes an optional `env`
// so tests can pass fakes.

const defaultEnv = () =>
  typeof window === 'undefined'
    ? {}
    : { matchMedia: window.matchMedia?.bind(window), navigator: window.navigator, document: window.document }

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

export function hasWebGL(env = defaultEnv()) {
  try {
    const canvas = env.document?.createElement('canvas')
    const gl = canvas?.getContext('webgl2') || canvas?.getContext('webgl')
    if (!gl) return false
    gl.getExtension?.('WEBGL_lose_context')?.loseContext()
    return true
  } catch {
    return false
  }
}

// Hardware and network only. Motion preference is tracked live by the caller.
export function isCapableDevice(env = defaultEnv()) {
  return !isLowPower(env) && hasWebGL(env)
}

export function canRunScene(env = defaultEnv()) {
  return !prefersReducedMotion(env) && isCapableDevice(env)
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
