import { describe, expect, it, vi } from 'vitest'
import { collect, merge, monthly, pick } from '../../scripts/snapshot-history.mjs'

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

  it('keeps the last rated rating of each month', () => {
    const game = (end_time, rating, rated = true) => ({ end_time, rated, rules: 'chess', time_class: 'blitz', white: { username: 'me', rating }, black: { username: 'you', rating: 1 } })
    expect(monthly([game(1767300000, 1810), game(1767260000, 1800), game(1767400000, 999, false)], 'Me')).toEqual([{ month: '2026-01', blitz: 1810 }])
  })

  it('keeps one entry per date, in order', () => {
    const history = [{ date: '2026-12-24', chess: { bullet: 2100 } }]
    const next = merge(merge(history, '2026-12-23', { mcsr: { elo: 900 } }), '2026-12-24', { osu: { pp: 1 } })
    expect(next.map(e => e.date)).toEqual(['2026-12-23', '2026-12-24'])
    expect(next[1]).toEqual({ date: '2026-12-24', chess: { bullet: 2100 }, osu: { pp: 1 } })
  })
})
