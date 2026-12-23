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

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const file = fileURLToPath(new URL('../src/data/history.json', import.meta.url))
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
