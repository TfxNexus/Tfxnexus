import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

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

  it('keeps the SPA rewrite for pages but not for missing build files', () => {
    const [{ source, destination }] = config.rewrites
    expect(destination).toBe('/index.html')
    const matches = path => new RegExp(`^${source}$`).test(path)
    expect(['/', '/about', '/projects/deepforge', '/nope'].every(matches)).toBe(true)
    expect(matches('/assets/index-old.js')).toBe(false)
  })

  it('caches only hashed build files for a year', () => {
    const rule = config.headers.find(h => h.headers.some(x => x.key === 'Cache-Control'))
    const matches = path => new RegExp(`^${rule.source}$`).test(path)
    expect(matches('/assets/index-abc123.js')).toBe(true)
    expect(['/', '/about', '/assets/osu-logo.jpg', '/resume.pdf'].some(matches)).toBe(false)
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
