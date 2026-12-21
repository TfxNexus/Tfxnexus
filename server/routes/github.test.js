import { describe, it, expect, vi } from 'vitest'
import express from 'express'
import request from 'supertest'
import { createGithubRouter, weeklyPushes } from './github.js'

const DAY = 24 * 60 * 60 * 1000
const NOW = Date.parse('2026-12-21T00:00:00Z')

const repo = (name, extra = {}) => ({ name, html_url: `https://github.com/me/${name}`, description: `${name} repo`, language: 'JavaScript', stargazers_count: 2, pushed_at: '2026-12-20T00:00:00Z', fork: false, archived: false, private: false, ...extra })
const push = daysAgo => ({ type: 'PushEvent', created_at: new Date(NOW - daysAgo * DAY).toISOString() })

function appWith(fetchImpl, clock = { t: NOW }) {
  const app = express()
  app.use('/api', createGithubRouter({ fetchImpl, now: () => clock.t, username: 'me', token: 'secret-token' }))
  return { app, clock }
}

const okFetch = () => vi.fn(async url => ({
  ok: true,
  json: async () => (String(url).includes('/repos')
    ? [repo('a'), repo('forked', { fork: true }), repo('old', { archived: true }), repo('b')]
    : [push(1), push(2), push(9), { type: 'WatchEvent', created_at: new Date(NOW).toISOString() }, push(200)]),
}))

describe('GET /api/github', () => {
  it('returns recent non-fork repos and weekly pushes', async () => {
    const fetchImpl = okFetch()
    const { app } = appWith(fetchImpl)
    const res = await request(app).get('/api/github')
    expect(res.body.source).toBe('live')
    expect(res.body.repos.map(r => r.name)).toEqual(['a', 'b'])
    expect(res.body.activity.total).toBe(3)
    expect(res.body.activity.weeks).toHaveLength(12)
    expect(res.body.activity.weeks[11]).toBe(2)
    expect(res.body.activity.weeks[10]).toBe(1)
  })

  it('sends the token and a user agent to GitHub', async () => {
    const fetchImpl = okFetch()
    await request(appWith(fetchImpl).app).get('/api/github')
    const headers = fetchImpl.mock.calls[0][1].headers
    expect(headers.Authorization).toBe('Bearer secret-token')
    expect(headers['User-Agent']).toBeTruthy()
  })

  it('caches responses until the TTL passes', async () => {
    const fetchImpl = okFetch()
    const { app, clock } = appWith(fetchImpl)
    await request(app).get('/api/github')
    await request(app).get('/api/github')
    expect(fetchImpl).toHaveBeenCalledTimes(2) // repos + events, once
    clock.t += 31 * 60 * 1000
    await request(app).get('/api/github')
    expect(fetchImpl).toHaveBeenCalledTimes(4)
  })

  it('serves the last good copy, marked stale, when GitHub fails later', async () => {
    let fail = false
    const good = okFetch()
    const fetchImpl = vi.fn((...args) => (fail ? Promise.resolve({ ok: false, status: 403 }) : good(...args)))
    const { app, clock } = appWith(fetchImpl)
    await request(app).get('/api/github')
    fail = true
    clock.t += 31 * 60 * 1000
    const res = await request(app).get('/api/github')
    expect(res.status).toBe(200)
    expect(res.body).toMatchObject({ source: 'live', stale: true })
  })

  it('falls back to a snapshot when GitHub is down and nothing is cached', async () => {
    const { app } = appWith(vi.fn(async () => { throw new Error('network down') }))
    const res = await request(app).get('/api/github')
    expect(res.status).toBe(200)
    expect(res.body.source).toBe('fallback')
    expect(res.body.profileUrl).toBe('https://github.com/me')
    expect(res.body.activity.weeks).toHaveLength(12)
    expect(Array.isArray(res.body.repos)).toBe(true)
  })
})

describe('weeklyPushes', () => {
  it('ignores non-push events, future events and anything older than 12 weeks', () => {
    const events = [push(0), push(83), push(84), { type: 'IssuesEvent', created_at: new Date(NOW).toISOString() }, push(-1)]
    expect(weeklyPushes(events, NOW).total).toBe(2)
  })
})
