// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import axe from 'axe-core'
import App from '../App'
import { LanguageProvider } from '../i18n/LanguageProvider'

// Same axe run as pages.a11y.test.jsx, but with Vietnamese selected.
const ROUTES = ['/', '/about', '/projects', '/resume', '/history', '/contact', '/blog']

beforeAll(() => {
  window.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })
  window.scrollTo = () => {}
  for (const name of ['IntersectionObserver', 'ResizeObserver']) {
    window[name] = class { observe() {} unobserve() {} disconnect() {} takeRecords() { return [] } }
  }
  HTMLCanvasElement.prototype.getContext = () => null
  vi.stubGlobal('fetch', () => Promise.reject(new Error('offline')))
  window.localStorage.setItem('lang', 'vi')
})

afterEach(cleanup)

describe('axe checks in Vietnamese', () => {
  it.each(ROUTES)('%s has no violations and uses Vietnamese copy', async path => {
    const { container } = render(
      <LanguageProvider>
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>
      </LanguageProvider>,
    )
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    expect(document.documentElement.lang).toBe('vi')
    expect(screen.getAllByRole('button', { name: 'EN: Chuyển sang tiếng Anh' }).length).toBeGreaterThan(0)
    const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false }, region: { enabled: false } } })
    expect(results.violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(' | ')}`)).toEqual([])
  }, 30000)
})
