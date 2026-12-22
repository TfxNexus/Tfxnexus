import { test, expect } from './helpers.js'
import { KNIGHTFALL_URL } from '../src/lib/knightfall.js'

// The game itself is tested in the Knightfall repo. Here the live site is stubbed, and the check
// is that /chess frames it and the production CSP lets it load.
test('/chess frames the Knightfall app', async ({ page }) => {
  await page.route(`${KNIGHTFALL_URL}**`, route =>
    route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Knightfall</title><h1>Knightfall stub</h1>' }))
  await page.goto('/chess')
  await expect(page.frameLocator('iframe[title="Knightfall chess game"]').getByRole('heading')).toHaveText('Knightfall stub')
})
