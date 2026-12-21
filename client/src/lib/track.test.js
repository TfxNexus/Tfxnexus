import { describe, expect, it, vi } from 'vitest'
import { trackEvent, trackingAllowed } from './track'

const ok = () => vi.fn(async () => ({ ok: true }))

describe('trackEvent', () => {
  it('posts the event name, id and target only', () => {
    const fetchImpl = ok()
    trackEvent('project_click', { id: 'knightfall', target: 'source' }, { enabled: true, fetchImpl, nav: {} })
    const [url, init] = fetchImpl.mock.calls[0]
    expect(url).toMatch(/\/api\/events$/)
    expect(JSON.parse(init.body)).toEqual({ event: 'project_click', id: 'knightfall', target: 'source' })
    expect(init.keepalive).toBe(true)
    expect(init.credentials).toBeUndefined()
  })

  it('does nothing in development or when disabled', () => {
    const fetchImpl = ok()
    trackEvent('project_click', { id: 'a' }, { enabled: false, fetchImpl, nav: {} })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('respects Do Not Track and Global Privacy Control', () => {
    expect(trackingAllowed({})).toBe(true)
    expect(trackingAllowed({ doNotTrack: '1' })).toBe(false)
    expect(trackingAllowed({ globalPrivacyControl: true })).toBe(false)
    const fetchImpl = ok()
    trackEvent('project_click', {}, { enabled: true, fetchImpl, nav: { doNotTrack: '1' } })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('never throws when the network fails', async () => {
    const fetchImpl = vi.fn(() => Promise.reject(new Error('offline')))
    expect(() => trackEvent('project_click', {}, { enabled: true, fetchImpl, nav: {} })).not.toThrow()
    const thrower = vi.fn(() => { throw new Error('sync') })
    expect(() => trackEvent('project_click', {}, { enabled: true, fetchImpl: thrower, nav: {} })).not.toThrow()
  })
})
