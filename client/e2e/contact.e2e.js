import { test, expect, mockApi } from './helpers.js'

async function fill(page, over = {}) {
  await page.getByLabel('Name', { exact: true }).fill(over.name ?? 'Ada Lovelace')
  await page.getByLabel('Email').fill(over.email ?? 'ada@example.com')
  await page.getByLabel('Message').fill(over.message ?? 'Hello, I would like to talk about an internship.')
}

test.describe('contact form', () => {
  test('shows field errors without calling the server', async ({ page }) => {
    let called = false
    await page.route('**/api/contact', route => { called = true; return route.abort() })
    await page.goto('/contact')
    await page.getByRole('button', { name: 'Send message' }).click()
    await expect(page.getByLabel('Name', { exact: true })).toHaveAttribute('aria-invalid', 'true')
    await expect(page.getByText('Enter your name.')).toBeVisible()
    await expect(page.getByText('Enter your email address.')).toBeVisible()
    await expect(page.getByLabel('Name', { exact: true })).toBeFocused()
    expect(called).toBe(false)
  })

  test('sends the message and confirms it', async ({ page }) => {
    let body
    await page.route('**/api/contact', async route => {
      if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST' } })
      body = route.request().postDataJSON()
      return route.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*', 'content-type': 'application/json' }, body: '{"ok":true}' })
    })
    await page.goto('/contact')
    await fill(page)
    await page.getByRole('button', { name: 'Send message' }).click()
    await expect(page.getByRole('status')).toContainText('Thanks')
    expect(body).toMatchObject({ name: 'Ada Lovelace', email: 'ada@example.com', website: '' })
    await expect(page.getByLabel('Message')).toHaveValue('')
  })

  test('explains when the email service is not configured', async ({ page }) => {
    await mockApi(page, '**/api/contact', { status: 503, json: { error: 'not configured' } })
    await page.goto('/contact')
    await fill(page)
    await page.getByRole('button', { name: 'Send message' }).click()
    await expect(page.getByRole('alert')).toContainText('not available right now')
    await expect(page.getByLabel('Message')).not.toHaveValue('')
  })
})
