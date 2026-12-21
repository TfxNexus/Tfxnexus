import express, { Router } from 'express'
import rateLimit from 'express-rate-limit'

// Tiny, privacy-friendly event log. No cookies, no IP addresses, no user agents stored.
//
//   POST /api/events  { event, id?, target? }   one JSON line per event on stdout (Render's log stream)
//   GET  /api/events/summary                    counts since the last restart, needs EVENTS_ADMIN_TOKEN
//
// Only allow listed events with slug-shaped ids are accepted, so the endpoint cannot be
// used to write arbitrary text into the logs.
//
// Env: EVENTS_ADMIN_TOKEN (optional). Without it the summary route does not exist.

export const EVENTS = new Set(['project_click', 'case_study_open', 'resume_download', 'contact_sent'])
const SLUG = /^[a-z0-9][a-z0-9-]{0,59}$/
const TARGETS = new Set(['source', 'visit', 'case_study', 'card', 'marquee'])

export function createEventsRouter({ env = process.env, log = line => console.log(line), now = () => new Date(), limit = 60 } = {}) {
  const router = Router()
  const tally = new Map() // "event:id" -> count
  const startedAt = now().toISOString()

  const limiter = rateLimit({
    windowMs: 60 * 1000,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (req, res) => res.status(429).json({ error: 'Too many events' }),
  })

  router.post('/events', limiter, express.json({ limit: '1kb' }), (req, res) => {
    res.set('Cache-Control', 'no-store')
    const { event, id, target } = req.body || {}
    if (!EVENTS.has(event)) return res.status(400).json({ error: 'Unknown event' })
    if (id !== undefined && !(typeof id === 'string' && SLUG.test(id))) return res.status(400).json({ error: 'Invalid id' })
    if (target !== undefined && !TARGETS.has(target)) return res.status(400).json({ error: 'Invalid target' })

    const entry = { type: 'portfolio_event', event, ...(id && { id }), ...(target && { target }), at: now().toISOString() }
    log(JSON.stringify(entry))
    const key = id ? `${event}:${id}` : event
    tally.set(key, (tally.get(key) || 0) + 1)
    res.status(204).end()
  })

  router.get('/events/summary', (req, res) => {
    res.set('Cache-Control', 'no-store')
    const token = env.EVENTS_ADMIN_TOKEN
    if (!token) return res.status(404).json({ error: 'Not found' })
    if (req.get('Authorization') !== `Bearer ${token}`) return res.status(401).json({ error: 'Unauthorized' })
    const counts = Object.fromEntries([...tally.entries()].sort((a, b) => b[1] - a[1]))
    res.json({ since: startedAt, note: 'In-memory counts, reset on restart. The log lines are the durable record.', counts })
  })

  return router
}

export default createEventsRouter
