import history from '../data/history.json'

const num = n => (n == null ? null : Number(n).toLocaleString())
const fmtK = n => (n >= 1000 ? `${(n / 1000).toFixed(1)}K` : n)

// MCSR Ranked tiers: Coal under 600, Iron 600, Gold 900, Emerald 1200, Diamond 1500, Netherite 2000.
const mcsrRank = elo => {
  if (elo == null) return null
  if (elo >= 2000) return 'Netherite'
  const [name, from, step] = [['Diamond', 1500, 170], ['Emerald', 1200, 100], ['Gold', 900, 100], ['Iron', 600, 100], ['Coal', 0, 200]].find(t => elo >= t[1])
  const division = name === 'Diamond' ? (elo >= 1800 ? 3 : elo >= 1650 ? 2 : 1) : Math.min(3, Math.floor((elo - from) / step) + 1)
  return `${name} ${'I'.repeat(division)}`
}

// Turns each API response into [label, value] rows. Missing values are dropped,
// so a half-working API never renders "#undefined" or "null%".
export const ROWS = {
  osu: d => [['Global rank', d.rank != null ? `#${num(d.rank)}` : null], ['Country rank', d.countryRank != null ? `#${num(d.countryRank)}` : null], ['PP', d.pp ? `${num(d.pp)}pp` : null], ['Accuracy', d.accuracy ? `${d.accuracy}%` : null]],
  draftout: d => [['ELO', d.elo], ['Win rate', d.winRate != null ? `${d.winRate}%` : null], ['Best streak', d.bestStreak]],
  mcsr: d => [['Rank', mcsrRank(d.elo)], ['ELO', d.elo], ['Ranked PB', d.bestTimeMs ? `${Math.floor(d.bestTimeMs / 60000)}:${String(Math.floor(d.bestTimeMs / 1000) % 60).padStart(2, '0')}` : null], ['Ranked wins', d.wins]],
  chess: d => [['Rapid', d.rapid], ['Blitz', d.blitz], ['Bullet', d.bullet]],
  clashroyale: d => [['Trophies', num(d.trophies)], ['Best', num(d.bestTrophies)], ['Wins', num(d.wins)], ['Level', d.level]],
  clashofclans: d => [['Town Hall', d.townHallLevel ? `TH${d.townHallLevel}` : null], ['Trophies', num(d.trophies)], ['Best', num(d.bestTrophies)], ['War stars', num(d.warStars)]],
  youtube: d => [['Subscribers', d.subscribers != null ? fmtK(d.subscribers) : null], ['Videos', d.videos], ['Views', d.views != null ? fmtK(d.views) : null]],
}

// Drops empty values so a half-working API never renders "undefined" or "NaN".
export const cleanRows = rows =>
  rows.filter(([, v]) => v != null && v !== '' && !Number.isNaN(v))

// Shown while the API sleeps: the newest daily snapshot, on top of any hand-written fallback.
export function savedRows(stats, days = history) {
  const latest = days.filter(day => day[stats.type]).at(-1)?.[stats.type]
  const rows = new Map((stats.fallback ?? []).map(r => [r.label, r.value]))
  for (const [label, value] of latest ? cleanRows(ROWS[stats.type]?.(latest) ?? []) : []) rows.set(label, value)
  return [...rows]
}
