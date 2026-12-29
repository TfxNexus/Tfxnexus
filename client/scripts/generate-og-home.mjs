// Photographs the real home page, 3D scene included, as public/og.jpg (1200x630).
// Run `npm run build`, then `npm run generate:og-home` after changing the hero,
// and commit the image. It needs a graphics card, so it is not part of the build.
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { chromium } from '@playwright/test'
import { preview } from 'vite'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const server = await preview({ root, preview: { port: 4198, strictPort: true } })
const browser = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist'] })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'dark', locale: 'en' })
  await page.goto('http://localhost:4198/')
  // Only the name, tagline and scene: a preview is shown small.
  await page.addStyleTag({ content: `
    nav, .hero-bio, .hero-links, body .fixed:not(.scene) { display: none !important; }
    .hero { min-height: 100vh !important; padding-block: 0 !important; }
    .hero-tag { font-size: 1.9rem !important; }` })
  await page.locator('.scene canvas').waitFor()
  await page.waitForTimeout(4500) // the fly-in has finished
  await page.screenshot({ path: join(root, 'public/og.jpg'), type: 'jpeg', quality: 88 })
  console.log('og.jpg written')
} finally {
  await browser.close()
  await server.close()
}
process.exit(0)
