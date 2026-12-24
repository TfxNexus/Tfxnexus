import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { test, expect } from './helpers.js'

// Real-browser axe run, including color contrast, which jsdom cannot check.
// /chess is left out here: it is finished code that this suite must not force changes to.
const axeSource = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8')

const PATHS = ['/', '/about', '/projects', '/projects/knightfall-chess', '/resume', '/history', '/blog', '/contact']

for (const scheme of ['light', 'dark']) {
  for (const path of PATHS) {
    test(`${path} has no axe violations in ${scheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' })
      await page.addInitScript(s => localStorage.setItem('theme', s), scheme)
      await page.goto(path)
      await expect(page.locator('main')).toBeVisible()
      await page.waitForTimeout(1000) // let entrance animations finish so contrast is measured on final colors
      await page.evaluate(axeSource)
      const violations = await page.evaluate(async () => {
        const result = await window.axe.run(document, { resultTypes: ['violations'], preload: false })
        return result.violations.map(v => `${v.id} (${v.impact}): ${v.nodes.map(n => n.target.join(' ')).slice(0, 3).join(' | ')}`)
      })
      expect(violations).toEqual([])
    })
  }
}
