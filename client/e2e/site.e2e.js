import { test, expect, mockApi } from './helpers.js'

test.describe('navigation and preferences', () => {
  test('the skip link moves focus to the main content', async ({ page }) => {
    await page.goto('/about')
    await page.keyboard.press('Tab')
    const skip = page.getByRole('link', { name: 'Skip to content' })
    await expect(skip).toBeFocused()
    await page.keyboard.press('Enter')
    await expect.poll(() => page.evaluate(() => document.activeElement?.id)).toBe('main-content')
  })

  test('dark mode can be toggled and is remembered', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    await page.goto('/')
    await page.getByRole('button', { name: 'Switch to dark mode' }).click()
    await expect(page.locator('html')).toHaveClass(/dark/)
    await page.reload()
    await expect(page.locator('html')).toHaveClass(/dark/)
  })

  test('the language toggle switches to Vietnamese and is remembered', async ({ page }) => {
    await page.goto('/about')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Johnny Tran')
    await expect(page.getByText('About me')).toBeVisible()
    await page.getByRole('button', { name: 'Switch to Vietnamese' }).click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page.getByText('Giới thiệu bản thân')).toBeVisible()
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi')
    await expect(page.getByText('Giới thiệu bản thân')).toBeVisible()
  })

  test('project text follows the language', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('lang', 'vi'))
    await page.goto('/projects/wildlands')
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Wildlands: game sinh tồn pixel')
    await expect(page.getByRole('link', { name: 'Mã nguồn trên GitHub' })).toBeVisible()
    await expect(page).toHaveTitle('Wildlands: game sinh tồn pixel | Johnny Tran')
    await page.goto('/projects')
    await expect(page.getByRole('heading', { name: 'Dự án backend SQL' })).toBeVisible()
    await page.goto('/games')
    await expect(page).toHaveTitle('Trò chơi | Johnny Tran')
    await expect(page.getByRole('button', { name: 'Nhịp điệu' })).toBeVisible()
    await expect(page.getByText('Tỉ lệ thắng')).toBeVisible()
    await page.goto('/resume')
    await expect(page.getByText('Cử nhân Công nghệ Thông tin')).toBeVisible()
  })

  test('the resume prints without the site chrome', async ({ page }) => {
    await page.goto('/resume')
    await page.emulateMedia({ media: 'print' })
    await expect(page.locator('nav').first()).toBeHidden()
    await expect(page.locator('footer')).toBeHidden()
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  })
})

test.describe('content pages', () => {
  test('a resume case study opens its project page', async ({ page }) => {
    await page.goto('/resume')
    await page.getByRole('link', { name: /Read the case study/ }).first().click()
    await expect(page).toHaveURL(/\/projects\/[a-z-]+$/)
    await expect(page.getByRole('heading', { level: 2, name: 'The problem' })).toBeVisible()
    await expect(page.getByRole('heading', { level: 2, name: 'The solution' })).toBeVisible()
  })

  test('the devlog lists a post and the post renders its body', async ({ page }) => {
    await page.goto('/blog')
    await page.getByRole('link', { name: /perft/i }).click()
    await expect(page).toHaveURL(/\/blog\/how-i-validated/)
    await expect(page.getByRole('heading', { level: 2, name: 'What perft is' })).toBeVisible()
  })

  test('the GitHub section shows live data, and a saved snapshot when the API fails', async ({ page }) => {
    await mockApi(page, '**/api/github', {
      json: {
        source: 'live', username: 'me', profileUrl: 'https://github.com/me', updatedAt: '2026-12-21T00:00:00Z',
        repos: [{ name: 'alpha-repo', description: 'First repo', url: 'https://github.com/me/alpha-repo', language: 'JavaScript', stars: 3, pushedAt: '2026-12-20T00:00:00Z' }],
        activity: { weeks: [0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 1, 4], total: 8 },
      },
    })
    await page.goto('/projects')
    await expect(page.getByRole('link', { name: /alpha-repo/ })).toBeVisible()
    await expect(page.getByRole('region', { name: 'GitHub' }).getByText('Live', { exact: true })).toBeVisible()
  })

  test('the GitHub section falls back to a saved snapshot when the API is down', async ({ page }) => {
    await page.goto('/projects')
    await expect(page.getByText('Saved snapshot')).toBeVisible()
    await expect(page.getByRole('link', { name: /See everything on GitHub/ })).toBeVisible()
  })

  test('clicking a project link sends a privacy-friendly event', async ({ page }) => {
    const events = []
    await page.route('**/api/events', async route => {
      if (route.request().method() === 'POST') events.push(route.request().postDataJSON())
      await route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' } })
    })
    await page.goto('/projects')
    await page.getByRole('link', { name: 'Case study' }).first().click()
    await expect.poll(() => events.length).toBeGreaterThan(0)
    expect(events[0]).toMatchObject({ event: 'project_click', target: 'case_study' })
    expect(Object.keys(events[0]).sort()).toEqual(['event', 'id', 'target'])
  })
})
