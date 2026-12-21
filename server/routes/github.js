import { Router } from 'express'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

// Recent public repos and push activity for the portfolio owner.
//
//   GET /api/github  ->  { source, username, profileUrl, updatedAt, repos, activity }
//
// Env (all optional):
//   GITHUB_USERNAME  account to show, defaults to the one in data/profile.json
//   GITHUB_TOKEN     read-only token (no scopes needed for public data) that lifts the
//                    unauthenticated limit of 60 requests per hour to 5000
//
// Responses are cached in memory. If GitHub is down or rate limited we serve the last
// good copy, and if there is none we serve a snapshot built from data/projects.json.

const WEEKS = 12
const WEEK_MS = 7 * 24 * 60 * 60 * 1000
const TTL_MS = 30 * 60 * 1000
const dataFile = name => JSON.parse(readFileSync(fileURLToPath(new URL(`../data/${name}`, import.meta.url)), 'utf8'))

export function defaultUsername() {
  if (process.env.GITHUB_USERNAME) return process.env.GITHUB_USERNAME
  const url = dataFile('profile.json').contact?.github || ''
  return url.split('/').filter(Boolean).pop() || ''
}

export function fallbackSnapshot(username) {
  const repos = dataFile('projects.json')
    .filter(p => p.repoUrl)
    .map(p => ({
      name: p.repoUrl.split('/').filter(Boolean).pop(),
      description: p.description || null,
      url: p.repoUrl,
      language: null,
      stars: null,
      pushedAt: null,
    }))
  return {
    source: 'fallback',
    username,
    profileUrl: `https://github.com/${username}`,
    updatedAt: null,
    repos,
    activity: { weeks: Array(WEEKS).fill(0), total: 0 },
  }
}

// Pushes per week for the last WEEKS weeks, oldest first. The public events feed only
// reaches back about 90 days, so this counts pushes, not every commit.
export function weeklyPushes(events, now) {
  const weeks = Array(WEEKS).fill(0)
  for (const e of events) {
    if (e.type !== 'PushEvent') continue
    const age = now - new Date(e.created_at).getTime()
    if (!(age >= 0)) continue
    const index = Math.floor(age / WEEK_MS)
    if (index < WEEKS) weeks[WEEKS - 1 - index] += 1
  }
  return { weeks, total: weeks.reduce((a, b) => a + b, 0) }
}

export function createGithubRouter({
  fetchImpl = fetch,
  now = Date.now,
  username = defaultUsername(),
  token = process.env.GITHUB_TOKEN,
} = {}) {
  const router = Router()
  let cache = null // { data, expires }

  async function gh(path) {
    const headers = { 'User-Agent': 'portfolio-site/1.0', Accept: 'application/vnd.github+json' }
    if (token) headers.Authorization = `Bearer ${token}`
    const res = await fetchImpl(`https://api.github.com${path}`, { headers, signal: AbortSignal.timeout(6000) })
    if (!res.ok) throw new Error(`GitHub ${res.status}`)
    return res.json()
  }

  async function load() {
    const user = encodeURIComponent(username)
    const [repos, events] = await Promise.all([
      gh(`/users/${user}/repos?sort=pushed&direction=desc&per_page=30&type=owner`),
      gh(`/users/${user}/events/public?per_page=100`),
    ])
    return {
      source: 'live',
      username,
      profileUrl: `https://github.com/${username}`,
      updatedAt: new Date(now()).toISOString(),
      repos: repos
        .filter(r => !r.fork && !r.archived && !r.private)
        .slice(0, 6)
        .map(r => ({
          name: r.name,
          description: r.description || null,
          url: r.html_url,
          language: r.language || null,
          stars: r.stargazers_count ?? 0,
          pushedAt: r.pushed_at || null,
        })),
      activity: weeklyPushes(events, now()),
    }
  }

  router.get('/github', async (req, res) => {
    if (!username) return res.json(fallbackSnapshot(''))
    if (cache && cache.expires > now()) return res.json(cache.data)
    try {
      const data = await load()
      cache = { data, expires: now() + TTL_MS }
      res.json(data)
    } catch (e) {
      console.error('github error:', e.message)
      // Prefer the last good copy, even if stale, over the bare snapshot.
      if (cache) return res.json({ ...cache.data, stale: true })
      res.json(fallbackSnapshot(username))
    }
  })

  return router
}

export default createGithubRouter
