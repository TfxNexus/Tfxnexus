import { test, expect } from './helpers.js'

const PAGES = [
  ['/', /./],
  ['/about', /./],
  ['/projects', /./],
  ['/projects/knightfall-chess', /Knightfall/],
  ['/games', /TfxNexus/],
  ['/resume', /./],
  ['/history', /./],
  ['/blog', /./],
  ['/blog/how-i-validated-my-chess-engine-with-perft', /perft/i],
  ['/contact', /./],
]

for (const [path, heading] of PAGES) {
  test(`${path} loads with a heading and no console, page or CSP errors`, async ({ page }) => {
    const response = await page.goto(path)
    expect(response.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 }).first()).toHaveText(heading)
    await expect(page.locator('main')).toBeVisible()
  })
}

test('security headers are served on every route', async ({ request }) => {
  for (const path of ['/', '/games', '/projects/knightfall-chess']) {
    const res = await request.get(path)
    const h = res.headers()
    expect(h['content-security-policy'], path).toContain("default-src 'self'")
    expect(h['x-content-type-options']).toBe('nosniff')
    expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin')
  }
})

test('unknown routes show the 404 page and are marked noindex', async ({ page }) => {
  await page.goto('/this-page-does-not-exist')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('404')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex')
})

test('each route sets its own title, canonical link and social image', async ({ page }) => {
  await page.goto('/projects')
  await expect(page).toHaveTitle(/Projects/)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://tfxnexus.vercel.app/projects')
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\/projects\.png$/)
})

test('link previews get page metadata without JavaScript', async ({ request }) => {
  const html = await (await request.get('/projects/deepforge')).text()
  expect(html).toContain('<title>Deepforge: an idle mining game | Johnny Tran</title>')
  expect(html).toContain('https://tfxnexus.vercel.app/og/project-deepforge.png')
  expect((await request.get('/assets/missing.js')).status()).toBe(404)
  expect((await request.get('/no-such-page')).status()).toBe(404)
  expect((await request.get('/chess')).url()).toContain('/projects/knightfall-chess')
})

test('sitemap, feed and resume PDF are served with the right types', async ({ request }) => {
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.headers()['content-type']).toContain('xml')
  const xml = await sitemap.text()
  for (const path of ['/games', '/blog', '/contact', '/projects/knightfall-chess']) expect(xml).toContain(`https://tfxnexus.vercel.app${path}</loc>`)
  const rss = await request.get('/rss.xml')
  expect(rss.headers()['content-type']).toContain('xml')
  expect(await rss.text()).toContain('<item>')
  const pdf = await request.get('/resume.pdf')
  expect(pdf.headers()['content-type']).toContain('application/pdf')
})
