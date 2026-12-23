import express from 'express'
import request from 'supertest'
import { afterEach, describe, expect, it, vi } from 'vitest'
import statsRouter from './stats.js'

const app = express().use('/api', statsRouter)
const reply = body => vi.fn(async () => ({ ok: true, json: async () => body, text: async () => body }))

describe('game stats', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('does not cache a failed Draftout reply, then maps a good one', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: false, status: 403 })))
    const bad = await request(app).get('/api/stats/draftout')
    expect(bad.body.reason).toBe('Draftout 403')
    vi.stubGlobal('fetch', reply({ player: { elo: 1407 }, record: { winRate: 0.6041666 }, aggregate: { peakElo: 1407, bestStreak: 6 } }))
    const res = await request(app).get('/api/stats/draftout')
    expect(res.body).toMatchObject({ elo: 1407, winRate: 60.4, bestStreak: 6 })
  })

  it('maps the MCSR Ranked response', async () => {
    vi.stubGlobal('fetch', reply({ data: { eloRate: 900, statistics: { total: { bestTime: { ranked: 821000 }, wins: { ranked: 12 } } } } }))
    const res = await request(app).get('/api/stats/mcsr')
    expect(res.body).toEqual({ elo: 900, bestTimeMs: 821000, wins: 12 })
  })
})
