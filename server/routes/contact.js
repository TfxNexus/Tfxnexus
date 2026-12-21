import express, { Router } from 'express'
import rateLimit from 'express-rate-limit'

// POST /api/contact  { name, email, message, website }
//
// Validates on the server, rate limits per IP, and sends the message with Resend
// (https://resend.com, free tier) through its HTTP API. Nothing is stored.
//
// Env:
//   RESEND_API_KEY  API key. Without it the route answers 503 and the site shows a mailto link.
//   CONTACT_TO      inbox that receives messages
//   CONTACT_FROM    verified sender, defaults to Resend's test sender "Portfolio <onboarding@resend.dev>"
//                   (the test sender can only deliver to the email of your Resend account)

export const LIMITS = { name: 100, email: 254, messageMin: 10, messageMax: 4000 }
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/

const clean = v => (typeof v === 'string' ? v.replace(/\r\n/g, '\n').trim() : '')
const oneLine = v => v.replace(/[\r\n\t]+/g, ' ')

export function validateContact(body = {}) {
  const name = oneLine(clean(body.name))
  const email = clean(body.email)
  const message = clean(body.message)
  const errors = {}
  if (!name) errors.name = 'Enter your name.'
  else if (name.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`
  if (!email) errors.email = 'Enter your email address.'
  else if (email.length > LIMITS.email || !EMAIL.test(email)) errors.email = 'Enter a valid email address.'
  if (message.length < LIMITS.messageMin) errors.message = `Write at least ${LIMITS.messageMin} characters.`
  else if (message.length > LIMITS.messageMax) errors.message = `Keep your message under ${LIMITS.messageMax} characters.`
  return { ok: Object.keys(errors).length === 0, errors, value: { name, email, message } }
}

export function createContactRouter({
  fetchImpl = fetch,
  env = process.env,
  limit = 5,
  windowMs = 60 * 60 * 1000,
} = {}) {
  const router = Router()

  const limiter = rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    handler: (req, res) => res.status(429).json({ error: 'Too many messages. Please try again later.' }),
  })

  router.post('/contact', limiter, express.json({ limit: '10kb' }), async (req, res) => {
    res.set('Cache-Control', 'no-store')

    // Honeypot: real people never fill the hidden field. Pretend it worked.
    if (clean(req.body?.website)) return res.json({ ok: true })

    const { ok, errors, value } = validateContact(req.body)
    if (!ok) return res.status(400).json({ error: 'Please fix the highlighted fields.', fields: errors })

    if (!env.RESEND_API_KEY || !env.CONTACT_TO) {
      return res.status(503).json({ error: 'The contact form is not available right now.' })
    }

    try {
      const r = await fetchImpl('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
          to: [env.CONTACT_TO],
          reply_to: value.email,
          subject: `Portfolio message from ${value.name}`.slice(0, 150),
          text: `Name: ${value.name}\nEmail: ${value.email}\n\n${value.message}\n`,
        }),
        signal: AbortSignal.timeout(8000),
      })
      if (!r.ok) throw new Error(`Resend ${r.status}`)
      res.json({ ok: true })
    } catch (e) {
      console.error('contact error:', e.message)
      res.status(502).json({ error: 'Could not send your message. Please try again or email me directly.' })
    }
  })

  return router
}

export default createContactRouter
