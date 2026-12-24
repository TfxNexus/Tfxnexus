import { test as base, expect } from '@playwright/test'

const CORS = {
  'access-control-allow-origin': '*',
  'access-control-allow-headers': '*',
  'access-control-allow-methods': 'GET,POST,OPTIONS',
}

// Fulfils a cross-origin API call, answering the CORS preflight too.
export function mockApi(page, pattern, { status = 200, json = {} } = {}) {
  return page.route(pattern, route => {
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: CORS })
    return route.fulfill({ status, headers: { ...CORS, 'content-type': 'application/json' }, body: JSON.stringify(json) })
  })
}

// Every test gets a page that records console errors, uncaught errors and CSP violations,
// and a stubbed backend so results never depend on the live servers.
export const test = base.extend({
  page: async ({ page }, applyPage) => {
    const problems = []
    page.on('pageerror', e => problems.push(`pageerror: ${e.message}`))
    page.on('console', msg => {
      if (msg.type() !== 'error') return
      const text = msg.text()
      // Stubbed API calls answer 503 on purpose, which Chrome reports as a failed resource.
      if (/Failed to load resource/.test(text)) return
      problems.push(`console: ${text}`)
    })
    await page.addInitScript(() => {
      document.addEventListener('securitypolicyviolation', e => {
        console.error(`CSP violation: ${e.violatedDirective} blocked ${e.blockedURI}`)
      })
    })
    await mockApi(page, '**/api/stats/**', { status: 503, json: { error: 'stubbed' } })
    await mockApi(page, '**/api/github', { status: 503, json: { error: 'stubbed' } })
    await mockApi(page, '**/api/events', { status: 204, json: {} })
    // Vercel serves its analytics script only when deployed, so answer it locally.
    await page.route('**/_vercel/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }))
    await applyPage(page)
    expect(problems, 'console errors, page errors or CSP violations').toEqual([])
  },
})

export { expect }
