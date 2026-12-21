import { test, expect } from './helpers.js'

// The chess page must keep working, including its Web Worker, under the production CSP.
test('/chess loads directly and the computer answers a move', async ({ page }) => {
  await page.goto('/chess')
  await expect(page.getByRole('group', { name: 'Chess board' })).toBeVisible()

  await page.getByRole('button', { name: 'Start game' }).click()
  await expect(page.getByRole('img', { name: 'White Pawn on e2' })).toBeVisible()

  await page.locator('[data-square="e2"]').click()
  await page.locator('[data-square="e4"]').click()
  await expect(page.getByRole('img', { name: 'White Pawn on e4' })).toBeVisible()

  // One ply from us, one from the computer's worker.
  await expect(page.locator('.kf-movelist .kf-ply:not(.gap)')).toHaveCount(2, { timeout: 30_000 })
})
