import { describe, expect, it } from 'vitest'
import { canRunScene, hasWebGL, isCapableDevice, isLowPower, prefersReducedMotion } from './capability'

const media = flags => query => ({ matches: Boolean(flags[query]) })
const canvasDoc = ctx => ({ createElement: () => ({ getContext: type => (ctx && (type === 'webgl2' || type === 'webgl') ? ctx : null) }) })
const goodEnv = (over = {}) => ({
  matchMedia: media({}),
  navigator: { hardwareConcurrency: 8 },
  document: canvasDoc({ getExtension: () => null }),
  ...over,
})

describe('capability checks', () => {
  it('detects reduced motion', () => {
    expect(prefersReducedMotion(goodEnv())).toBe(false)
    expect(prefersReducedMotion(goodEnv({ matchMedia: media({ '(prefers-reduced-motion: reduce)': true }) }))).toBe(true)
  })

  it('flags low-power devices', () => {
    expect(isLowPower(goodEnv())).toBe(false)
    expect(isLowPower({ navigator: { hardwareConcurrency: 2 } })).toBe(true)
    expect(isLowPower({ navigator: { hardwareConcurrency: 8, deviceMemory: 2 } })).toBe(true)
    expect(isLowPower({ navigator: { hardwareConcurrency: 8, connection: { saveData: true } } })).toBe(true)
    expect(isLowPower({ navigator: { hardwareConcurrency: 8, connection: { effectiveType: '2g' } } })).toBe(true)
    expect(isLowPower({ navigator: { hardwareConcurrency: 8 }, matchMedia: media({ '(prefers-reduced-data: reduce)': true }) })).toBe(true)
  })

  it('needs WebGL', () => {
    expect(hasWebGL(goodEnv())).toBe(true)
    expect(hasWebGL(goodEnv({ document: canvasDoc(null) }))).toBe(false)
    expect(hasWebGL({})).toBe(false)
  })

  it('only runs the scene on capable devices without reduced motion', () => {
    expect(canRunScene(goodEnv())).toBe(true)
    expect(isCapableDevice(goodEnv({ navigator: { hardwareConcurrency: 1 } }))).toBe(false)
    expect(canRunScene(goodEnv({ matchMedia: media({ '(prefers-reduced-motion: reduce)': true }) }))).toBe(false)
  })
})
