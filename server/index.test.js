import { describe, it, expect } from 'vitest'
import request from 'supertest'
import { createApp } from './index.js'

const app = createApp()

describe('server', () => {
  it('responds to /health', async () => {
    const res = await request(app).get('/health')
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ ok: true })
  })

  it('returns JSON 404 for unknown routes', async () => {
    const res = await request(app).get('/api/nope')
    expect(res.status).toBe(404)
  })

  it('allows the production origin', async () => {
    const res = await request(app).get('/health').set('Origin', 'https://tfxnexus.vercel.app')
    expect(res.headers['access-control-allow-origin']).toBe('https://tfxnexus.vercel.app')
  })

  it('does not allow lookalike origins', async () => {
    const res = await request(app).get('/health').set('Origin', 'https://tfxnexus-evil.vercel.app')
    expect(res.headers['access-control-allow-origin']).toBeUndefined()
  })
})
