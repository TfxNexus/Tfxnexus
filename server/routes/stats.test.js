import express from 'express'
import request from 'supertest'
import { afterEach, describe, expect, it, vi } from 'vitest'
import statsRouter from './stats.js'

const app = express().use('/api', statsRouter)
const reply = body => vi.fn(async () => ({ ok: true, json: async () => body, text: async () => body }))

describe('game stats', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('does not cache a Draftout page without stats, then reads a good one', async () => {
    vi.stubGlobal('fetch', reply('<body>nothing here</body>'))
    expect((await request(app).get('/api/stats/draftout')).status).toBe(500)
    vi.stubGlobal('fetch', reply('<body><p><b>1712</b> ELO<span>Peak 1729</span></p><p><b>62.1%</b>winrate</p><p><b>9</b>best winstreak</p></body>'))
    const res = await request(app).get('/api/stats/draftout')
    expect(res.body).toMatchObject({ elo: 1729, winRate: 62.1, bestStreak: 9 })
  })

  it('maps the MCSR Ranked response', async () => {
    vi.stubGlobal('fetch', reply({ data: { eloRate: 900, statistics: { total: { bestTime: { ranked: 821000 }, wins: { ranked: 12 } } } } }))
    const res = await request(app).get('/api/stats/mcsr')
    expect(res.body).toEqual({ elo: 900, bestTimeMs: 821000, wins: 12 })
  })
})
