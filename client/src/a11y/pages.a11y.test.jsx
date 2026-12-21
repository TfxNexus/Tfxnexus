// @vitest-environment jsdom
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import axe from 'axe-core'
import App from '../App'

// Runs axe-core against each page in jsdom. Real color contrast cannot be computed
// here, so it is covered by contrast.test.js. The /chess page is left to the browser tests.
const ROUTES = ['/', '/about', '/projects', '/projects/knightfall-chess', '/resume', '/history', '/contact', '/blog', '/blog/how-i-validated-my-chess-engine-with-perft', '/does-not-exist']

beforeAll(() => {
  const mq = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} })
  window.matchMedia = mq
  window.scrollTo = () => {}
  for (const name of ['IntersectionObserver', 'ResizeObserver']) {
    window[name] = class { observe() {} unobserve() {} disconnect() {} takeRecords() { return [] } }
  }
  HTMLCanvasElement.prototype.getContext = () => null
  vi.stubGlobal('fetch', () => Promise.reject(new Error('offline')))
})

afterEach(cleanup)

describe('axe accessibility checks', () => {
  it.each(ROUTES)('%s has no violations', async path => {
    const { container } = render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>,
    )
    await screen.findByRole('heading', { level: 1 }, { timeout: 15000 })
    const results = await axe.run(container, {
      rules: { 'color-contrast': { enabled: false }, region: { enabled: false } },
    })
    const summary = results.violations.map(v => `${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(' | ')}`)
    expect(summary).toEqual([])
  }, 30000)
})
