import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import { fileURLToPath } from 'url'
import statsRouter from './routes/stats.js'
import { createGithubRouter } from './routes/github.js'
import { createContactRouter } from './routes/contact.js'
import { createEventsRouter } from './routes/events.js'

const PORT = process.env.PORT || 3001

// Exact origins only. Extra origins (e.g. a Vercel preview) can be added with
// the ALLOWED_ORIGINS env var, comma separated.
const allowedOrigins = [
  'http://localhost:5173',
  'https://tfxnexus.vercel.app',
  ...(process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean),
]

export function createApp() {
  const app = express()
  app.disable('x-powered-by')
  // Render sits behind one proxy. Without this every visitor shares the proxy's IP
  // and the rate limiters would count all traffic together.
  app.set('trust proxy', 1)

  app.use(cors({
    origin: (origin, cb) => cb(null, !origin || allowedOrigins.includes(origin)),
  }))

  // Public endpoints that call third-party APIs with our keys: keep them cheap.
  app.use('/api', rateLimit({
    windowMs: 60 * 1000,
    limit: 60,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
  }))

  // Lets an uptime monitor keep the free Render instance awake.
  app.get('/health', (req, res) => res.json({ ok: true }))

  app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'public, max-age=300')
    next()
  })
  app.use('/api', statsRouter)
  app.use('/api', createGithubRouter())
  app.use('/api', createContactRouter())
  app.use('/api', createEventsRouter())

  app.use((req, res) => res.status(404).json({ error: 'Not found' }))

  // Body parser errors (too large, bad JSON) should be JSON, not an HTML stack trace.
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    const status = err.status && err.status < 500 ? err.status : 500
    res.status(status).json({ error: status === 500 ? 'Server error' : 'Bad request' })
  })
  return app
}

const app = createApp()

// Only listen when run directly, so tests can import the app.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
}

export default app
