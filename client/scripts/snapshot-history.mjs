// Saves one dated snapshot of the live stats to src/data/history.json.
// It reads the site's own API, so no API keys are needed here.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const FIELDS = {
  osu: ['rank', 'countryRank', 'pp', 'accuracy'],
  chess: ['bullet', 'blitz', 'rapid'],
  youtube: ['subscribers', 'views'],
  draftout: ['elo'],
  mcsr: ['elo'],
}

// Missing or non-numeric values are left out, never stored as zero.
export function pick(source, data) {
  const entries = FIELDS[source]
    .filter(key => data?.[key] != null && data[key] !== '' && Number.isFinite(Number(data[key])))
    .map(key => [key, Number(data[key])])
  return entries.length ? Object.fromEntries(entries) : null
}

// One entry per date. A second run on the same day fills gaps and updates values.
export function merge(history, date, snapshot) {
  if (!Object.keys(snapshot).length) return history
  const today = { ...history.find(e => e.date === date), date, ...snapshot }
  return [...history.filter(e => e.date !== date), today].sort((a, b) => a.date.localeCompare(b.date))
}

export async function collect(base, fetchImpl = fetch) {
  const snapshot = {}
  for (const source of Object.keys(FIELDS)) {
    try {
      // The free server can take a minute to wake up.
      const res = await fetchImpl(`${base}/api/stats/${source}`, { signal: AbortSignal.timeout(90_000) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const values = pick(source, await res.json())
      if (values) snapshot[source] = values
    } catch (e) {
      console.warn(`skipped ${source}: ${e.message}`)
    }
  }
  return snapshot
}

// Last rated standard-chess rating of each month, per time class.
export function monthly(games, user) {
  const months = {}
  for (const g of [...games].sort((a, b) => a.end_time - b.end_time)) {
    if (!g.rated || g.rules !== 'chess' || !['bullet', 'blitz', 'rapid'].includes(g.time_class)) continue
    const side = [g.white, g.black].find(p => p.username.toLowerCase() === user.toLowerCase())
    if (!side) continue
    const month = new Date(g.end_time * 1000).toISOString().slice(0, 7)
    months[month] = { ...months[month], month, [g.time_class]: side.rating }
  }
  return Object.values(months)
}

// Chess.com keeps every game, so this history can be rebuilt on each run.
async function chessHistory(user = 'Tfx_Nexus') {
  const get = async url => {
    const res = await fetch(url, { headers: { 'User-Agent': 'portfolio-site/1.0' }, signal: AbortSignal.timeout(30_000) })
    if (!res.ok) throw new Error(`Chess.com ${res.status}`)
    return res.json()
  }
  const { archives } = await get(`https://api.chess.com/pub/player/${user}/games/archives`)
  const games = []
  for (const url of archives.slice(-24)) games.push(...(await get(url)).games)
  return monthly(games, user)
}

// Last push and latest release of each repo shown on the Projects page.
async function repoInfo() {
  const projects = JSON.parse(readFileSync(new URL('../src/data/projects.json', import.meta.url), 'utf8'))
  const headers = { 'User-Agent': 'portfolio-site/1.0', ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) }
  const info = {}
  for (const { repoUrl } of projects) {
    const repo = repoUrl?.match(/github\.com\/([\w.-]+\/[\w.-]+?)\/?$/)?.[1]
    if (!repo) continue
    const get = path => fetch(`https://api.github.com/repos/${repo}${path}`, { headers, signal: AbortSignal.timeout(30_000) })
    const res = await get('')
    if (!res.ok) continue
    const release = await get('/releases/latest')
    info[repoUrl] = { updated: (await res.json()).pushed_at.slice(0, 10), ...(release.ok && { release: (await release.json()).tag_name }) }
  }
  return info
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = fileURLToPath(new URL('../src/data/history.json', import.meta.url))
  try {
    const months = await chessHistory()
    if (months.length) writeFileSync(new URL('../src/data/chess-history.json', import.meta.url), `${JSON.stringify(months, null, 2)}\n`)
  } catch (e) {
    console.warn(`skipped chess history: ${e.message}`)
  }
  const info = await repoInfo().catch(e => console.warn(`skipped repo info: ${e.message}`))
  if (info && Object.keys(info).length) writeFileSync(new URL('../src/data/repo-info.json', import.meta.url), `${JSON.stringify(info, null, 2)}\n`)
  const snapshot = await collect(process.env.API_BASE || 'https://tfxnexus-1.onrender.com')
  if (!Object.keys(snapshot).length) {
    console.error('No source answered; nothing saved.')
    process.exit(1)
  }
  // Dates follow Vietnam time.
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date())
  const history = JSON.parse(readFileSync(file, 'utf8'))
  writeFileSync(file, `${JSON.stringify(merge(history, date, snapshot), null, 2)}\n`)
  console.log(`saved ${date}: ${Object.keys(snapshot).join(', ')}`)
}
