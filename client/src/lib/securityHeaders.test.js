import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { KNIGHTFALL_URL } from './knightfall.js'

const read = rel => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8')
const config = JSON.parse(read('../../vercel.json'))
const headers = Object.fromEntries(config.headers[0].headers.map(h => [h.key, h.value]))

describe('vercel.json security headers', () => {
  it('sets the three baseline headers on every route', () => {
    expect(config.headers[0].source).toBe('/(.*)')
    expect(headers['X-Content-Type-Options']).toBe('nosniff')
    expect(headers['Referrer-Policy']).toBe('strict-origin-when-cross-origin')
    expect(headers['Content-Security-Policy']).toContain("default-src 'self'")
  })

  it('keeps the SPA rewrite', () => {
    expect(config.rewrites).toContainEqual({ source: '/(.*)', destination: '/index.html' })
  })

  it('allows framing the chess app and nothing else', () => {
    const origin = new URL(KNIGHTFALL_URL).origin
    expect(headers['Content-Security-Policy']).toMatch(new RegExp(`frame-src [^;]*${origin}`))
  })

  it('allows workers and blocks plugins and framing of this site', () => {
    const csp = headers['Content-Security-Policy']
    expect(csp).toContain("worker-src 'self'")
    expect(csp).toContain("object-src 'none'")
    expect(csp).toContain("frame-ancestors 'none'")
  })

  it('hashes the inline theme script in index.html', () => {
    // If you edit the inline script in index.html, update the sha256 in vercel.json.
    const html = read('../../index.html')
    const match = html.match(/<script>([\s\S]*?)<\/script>/)
    expect(match, 'inline theme script not found').toBeTruthy()
    const hash = createHash('sha256').update(match[1]).digest('base64')
    expect(headers['Content-Security-Policy']).toContain(`'sha256-${hash}'`)
  })
})
