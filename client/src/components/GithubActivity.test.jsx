// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { GithubActivity } from './GithubActivity'

afterEach(() => { cleanup(); vi.unstubAllGlobals() })

const live = {
  source: 'live',
  username: 'me',
  profileUrl: 'https://github.com/me',
  updatedAt: '2026-12-21T00:00:00Z',
  repos: [{ name: 'alpha', description: 'First repo', url: 'https://github.com/me/alpha', language: 'JavaScript', stars: 3, pushedAt: '2026-12-20T00:00:00Z' }],
  activity: { weeks: [0, 0, 1, 0, 0, 0, 2, 0, 0, 0, 1, 4], total: 8 },
}

describe('GithubActivity', () => {
  it('shows live repos and a described activity chart', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => ({ ok: true, json: async () => live })))
    render(<GithubActivity />)
    expect(await screen.findByText('alpha ↗')).toBeTruthy()
    expect(screen.getByText('Live')).toBeTruthy()
    expect(screen.getByRole('img').getAttribute('aria-label')).toContain('8 in total')
  })

  it('shows the saved snapshot when the server is unreachable', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('offline') }))
    render(<GithubActivity />)
    expect(await screen.findByText('Saved snapshot')).toBeTruthy()
    expect(screen.getByRole('link', { name: /See everything on GitHub/ })).toBeTruthy()
  })
})
