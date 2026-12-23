const num = n => (n == null ? null : Number(n).toLocaleString())
const fmtK = n => (n >= 1000 ? `${(n / 1000).toFixed(1)}K` : n)

// Turns each API response into [label, value] rows. Missing values are dropped,
// so a half-working API never renders "#undefined" or "null%".
export const ROWS = {
  osu: d => [['Global rank', d.rank != null ? `#${num(d.rank)}` : null], ['Country rank', d.countryRank != null ? `#${num(d.countryRank)}` : null], ['PP', d.pp ? `${num(d.pp)}pp` : null], ['Accuracy', d.accuracy ? `${d.accuracy}%` : null]],
  draftout: d => [['Peak ELO', d.elo], ['Win rate', d.winRate != null ? `${d.winRate}%` : null], ['Best streak', d.bestStreak]],
  mcsr: d => [['ELO', d.elo], ['Ranked PB', d.bestTimeMs ? `${Math.floor(d.bestTimeMs / 60000)}:${String(Math.floor(d.bestTimeMs / 1000) % 60).padStart(2, '0')}` : null], ['Ranked wins', d.wins]],
  chess: d => [['Rapid', d.rapid], ['Blitz', d.blitz], ['Bullet', d.bullet]],
  clashroyale: d => [['Trophies', num(d.trophies)], ['Best', num(d.bestTrophies)], ['Wins', num(d.wins)], ['Level', d.level]],
  clashofclans: d => [['Town Hall', d.townHallLevel ? `TH${d.townHallLevel}` : null], ['Trophies', num(d.trophies)], ['Best', num(d.bestTrophies)], ['War stars', num(d.warStars)]],
  youtube: d => [['Subscribers', d.subscribers != null ? fmtK(d.subscribers) : null], ['Videos', d.videos], ['Views', d.views != null ? fmtK(d.views) : null]],
}

// Drops empty values so a half-working API never renders "undefined" or "NaN".
export const cleanRows = rows =>
  rows.filter(([, v]) => v != null && v !== '' && !Number.isNaN(v))
