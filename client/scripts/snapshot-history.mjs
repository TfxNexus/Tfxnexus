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
      // A cold start plus a slow game API can take a while.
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

const DRAWS = ['agreed', 'repetition', 'stalemate', 'insufficient', '50move', 'timevsinsufficient']

// Wins, draws and losses of rated standard games by time class and colour, plus how the wins ended.
export function results(games, user) {
  const classes = {}
  let first = Infinity
  for (const g of games) {
    if (!g.rated || g.rules !== 'chess' || !['bullet', 'blitz', 'rapid'].includes(g.time_class)) continue
    const color = ['white', 'black'].find(c => g[c].username.toLowerCase() === user.toLowerCase())
    if (!color || g[color].result === 'aborted') continue
    const mine = g[color].result
    const c = classes[g.time_class] ??= { white: [0, 0, 0], black: [0, 0, 0], wins: {} }
    c[color][mine === 'win' ? 0 : DRAWS.includes(mine) ? 1 : 2]++
    if (mine === 'win') {
      const how = g[color === 'white' ? 'black' : 'white'].result
      c.wins[how] = (c.wins[how] ?? 0) + 1
    }
    first = Math.min(first, g.end_time)
  }
  return Object.keys(classes).length ? { since: new Date(first * 1000).toISOString().slice(0, 7), classes } : null
}

// Chess.com keeps every game, so this history can be rebuilt on each run.
async function chessHistory(user = 'Tfx_Nexus') {
  const get = async url => {
    const res = await fetch(url, { headers: { 'User-Agent': 'portfolio-site/1.0' }, signal: AbortSignal.timeout(30_000) })
    if (!res.ok) throw new Error(`Chess.com ${res.status}`)
    return res.json()
  }
  const { archives } = await get(`https://api.chess.com/pub/player/${user}/games/archives`)
  const months = []
  for (const url of archives) months.push((await get(url)).games)
  return { months: monthly(months.slice(-24).flat(), user), results: results(months.flat(), user) }
}

// Last push and latest release of each repo shown on the Projects page.
async function repoInfo() {
  const projects = JSON.parse(readFileSync(new URL('../src/data/projects.json', import.meta.url), 'utf8'))
  const headers = { 'User-Agent': 'portfolio-site/1.0', ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) }
  const info = {}
  const languages = {}
  for (const { repoUrl } of projects) {
    const repo = repoUrl?.match(/github\.com\/([\w.-]+\/[\w.-]+?)\/?$/)?.[1]
    if (!repo) continue
    const get = path => fetch(`https://api.github.com/repos/${repo}${path}`, { headers, signal: AbortSignal.timeout(30_000) })
    const res = await get('')
    if (!res.ok) continue
    const release = await get('/releases/latest')
    const langs = await get('/languages')
    if (langs.ok) languages[repo.split('/')[1]] = await langs.json()
    info[repoUrl] = { updated: (await res.json()).pushed_at.slice(0, 10), ...(release.ok && { release: (await release.json()).tag_name }) }
  }
  return { info, languages }
}

// Results of Knightfall's five levels playing each other, measured in its own repo.
async function knightfallLevels() {
  const res = await fetch('https://raw.githubusercontent.com/TfxNexus/Knightfall-chess/HEAD/docs/level-strength.json', { signal: AbortSignal.timeout(30_000) })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = await res.json()
  if (!data.results?.length) throw new Error('no results')
  return data
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = fileURLToPath(new URL('../src/data/history.json', import.meta.url))
  // Dates follow Vietnam time.
  const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date())
  const save = (name, data) => writeFileSync(new URL(`../src/data/${name}.json`, import.meta.url), `${JSON.stringify(data, null, 2)}\n`)
  try {
    const chess = await chessHistory()
    if (chess.months.length) save('chess-history', chess.months)
    if (chess.results) save('chess-results', { updated: date, ...chess.results })
  } catch (e) {
    console.warn(`skipped chess history: ${e.message}`)
  }
  try {
    const { info, languages } = await repoInfo()
    if (Object.keys(info).length) save('repo-info', info)
    // All or nothing: a missing repo would change every share.
    if (Object.keys(languages).length && Object.keys(languages).length === Object.keys(info).length) save('languages', { updated: date, repos: languages })
  } catch (e) {
    console.warn(`skipped repo info: ${e.message}`)
  }
  try {
    save('knightfall-levels', await knightfallLevels())
  } catch (e) {
    console.warn(`skipped Knightfall levels: ${e.message}`)
  }
  const snapshot = await collect(process.env.API_BASE || 'https://tfxnexus-api.vercel.app')
  if (!Object.keys(snapshot).length) {
    console.error('No source answered; nothing saved.')
    process.exit(1)
  }
  const history = JSON.parse(readFileSync(file, 'utf8'))
  writeFileSync(file, `${JSON.stringify(merge(history, date, snapshot), null, 2)}\n`)
  console.log(`saved ${date}: ${Object.keys(snapshot).join(', ')}`)
}
