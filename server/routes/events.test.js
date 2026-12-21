import { describe, it, expect, vi } from 'vitest'
import express from 'express'
import request from 'supertest'
import { createEventsRouter } from './events.js'

function appWith(opts = {}) {
  const log = vi.fn()
  const app = express()
  app.use('/api', createEventsRouter({ log, now: () => new Date('2026-12-21T10:00:00Z'), ...opts }))
  return { app, log }
}

describe('events', () => {
  it('logs one JSON line for a valid event and stores nothing personal', async () => {
    const { app, log } = appWith()
    const res = await request(app).post('/api/events').set('User-Agent', 'secret-agent').send({ event: 'project_click', id: 'knightfall', target: 'source' })
    expect(res.status).toBe(204)
    const line = log.mock.calls[0][0]
    expect(JSON.parse(line)).toEqual({ type: 'portfolio_event', event: 'project_click', id: 'knightfall', target: 'source', at: '2026-12-21T10:00:00.000Z' })
    expect(line).not.toContain('secret-agent')
  })

  it('rejects unknown events, bad ids and bad targets', async () => {
    const { app, log } = appWith()
    for (const body of [
      { event: 'drop_table' },
      { event: 'project_click', id: 'Has Spaces' },
      { event: 'project_click', id: 'x'.repeat(80) },
      { event: 'project_click', id: 'ok', target: 'elsewhere' },
      {},
    ]) {
      expect((await request(app).post('/api/events').send(body)).status).toBe(400)
    }
    expect(log).not.toHaveBeenCalled()
  })

  it('hides the summary unless a token is configured and sent', async () => {
    expect((await request(appWith({ env: {} }).app).get('/api/events/summary')).status).toBe(404)
    const { app } = appWith({ env: { EVENTS_ADMIN_TOKEN: 'tok' } })
    expect((await request(app).get('/api/events/summary')).status).toBe(401)
    await request(app).post('/api/events').send({ event: 'project_click', id: 'a' })
    await request(app).post('/api/events').send({ event: 'project_click', id: 'a' })
    await request(app).post('/api/events').send({ event: 'project_click', id: 'b' })
    const res = await request(app).get('/api/events/summary').set('Authorization', 'Bearer tok')
    expect(res.status).toBe(200)
    expect(Object.keys(res.body.counts)).toEqual(['project_click:a', 'project_click:b'])
    expect(res.body.counts['project_click:a']).toBe(2)
  })

  it('rate limits', async () => {
    const { app } = appWith({ limit: 2 })
    const send = () => request(app).post('/api/events').send({ event: 'resume_download' })
    expect((await send()).status).toBe(204)
    expect((await send()).status).toBe(204)
    expect((await send()).status).toBe(429)
  })
})
