import { describe, it, expect, vi } from 'vitest'
import express from 'express'
import request from 'supertest'
import { createContactRouter, validateContact } from './contact.js'

const good = { name: 'Ada', email: 'ada@example.com', message: 'Hello, I would like to talk about a project.' }
const env = { RESEND_API_KEY: 'key', CONTACT_TO: 'me@example.com' }

function appWith(opts = {}) {
  const app = express()
  app.set('trust proxy', 1)
  app.use('/api', createContactRouter({ env, fetchImpl: vi.fn(async () => ({ ok: true })), ...opts }))
  return app
}

describe('validateContact', () => {
  it('accepts a good message and trims it', () => {
    const r = validateContact({ ...good, name: '  Ada\nLovelace ' })
    expect(r.ok).toBe(true)
    expect(r.value.name).toBe('Ada Lovelace')
  })

  it('reports every bad field', () => {
    const r = validateContact({ name: '', email: 'nope', message: 'short' })
    expect(Object.keys(r.errors).sort()).toEqual(['email', 'message', 'name'])
    expect(validateContact({ ...good, message: 'x'.repeat(4001) }).errors.message).toBeTruthy()
    expect(validateContact({ ...good, email: 'a@b' }).ok).toBe(false)
    expect(validateContact({ ...good, name: 42 }).ok).toBe(false)
  })
})

describe('POST /api/contact', () => {
  it('sends through Resend with the sender as reply-to', async () => {
    const fetchImpl = vi.fn(async () => ({ ok: true }))
    const res = await request(appWith({ fetchImpl })).post('/api/contact').send(good)
    expect(res.status).toBe(200)
    expect(res.body).toEqual({ ok: true })
    const [url, init] = fetchImpl.mock.calls[0]
    expect(url).toBe('https://api.resend.com/emails')
    expect(init.headers.Authorization).toBe('Bearer key')
    const payload = JSON.parse(init.body)
    expect(payload).toMatchObject({ to: ['me@example.com'], reply_to: 'ada@example.com' })
    expect(payload.text).toContain(good.message)
  })

  it('returns field errors with 400 and sends nothing', async () => {
    const fetchImpl = vi.fn()
    const res = await request(appWith({ fetchImpl })).post('/api/contact').send({ ...good, email: 'bad' })
    expect(res.status).toBe(400)
    expect(res.body.fields.email).toBeTruthy()
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('swallows honeypot submissions without sending', async () => {
    const fetchImpl = vi.fn()
    const res = await request(appWith({ fetchImpl })).post('/api/contact').send({ ...good, website: 'http://spam.example' })
    expect(res.body).toEqual({ ok: true })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('answers 503 when the email service is not configured', async () => {
    const res = await request(appWith({ env: {} })).post('/api/contact').send(good)
    expect(res.status).toBe(503)
  })

  it('answers 502 when Resend fails', async () => {
    const res = await request(appWith({ fetchImpl: vi.fn(async () => ({ ok: false, status: 500 })) })).post('/api/contact').send(good)
    expect(res.status).toBe(502)
  })

  it('rate limits per IP', async () => {
    const app = appWith({ limit: 2 })
    const send = ip => request(app).post('/api/contact').set('X-Forwarded-For', ip).send(good)
    expect((await send('1.1.1.1')).status).toBe(200)
    expect((await send('1.1.1.1')).status).toBe(200)
    expect((await send('1.1.1.1')).status).toBe(429)
    expect((await send('2.2.2.2')).status).toBe(200)
  })

  it('rejects oversized bodies', async () => {
    const res = await request(appWith()).post('/api/contact').send({ ...good, message: 'x'.repeat(20000) })
    expect(res.status).toBe(413)
  })
})
