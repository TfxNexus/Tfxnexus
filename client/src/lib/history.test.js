import { describe, expect, it, vi } from 'vitest'
import { collect, merge, pick } from '../../scripts/snapshot-history.mjs'

describe('stats history', () => {
  it('never turns a missing value into zero', () => {
    expect(pick('osu', { rank: null, pp: '11808', accuracy: '' })).toEqual({ pp: 11808 })
    expect(pick('chess', {})).toBeNull()
  })

  it('skips a failed source and keeps the others', async () => {
    const fetchImpl = vi.fn(async url => url.endsWith('/chess')
      ? { ok: true, json: async () => ({ bullet: 2100 }) }
      : { ok: false, status: 500 })
    expect(await collect('http://x', fetchImpl)).toEqual({ chess: { bullet: 2100 } })
  })

  it('keeps one entry per date, in order', () => {
    const history = [{ date: '2026-12-24', chess: { bullet: 2100 } }]
    const next = merge(merge(history, '2026-12-23', { mcsr: { elo: 900 } }), '2026-12-24', { osu: { pp: 1 } })
    expect(next.map(e => e.date)).toEqual(['2026-12-23', '2026-12-24'])
    expect(next[1]).toEqual({ date: '2026-12-24', chess: { bullet: 2100 }, osu: { pp: 1 } })
  })
})
