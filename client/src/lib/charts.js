// Pure helpers behind the project and chess graphs, so the numbers can be tested.

// Adds up [win, draw, loss] lists.
export const addUp = lists => lists.reduce((sum, l) => sum.map((v, i) => v + l[i]), [0, 0, 0])

// { repo: { language: bytes } } to [{ name, bytes, share }], largest first.
export function languageShares(repos) {
  const total = {}
  for (const langs of repos) for (const [name, bytes] of Object.entries(langs)) total[name] = (total[name] ?? 0) + bytes
  const all = Object.values(total).reduce((a, b) => a + b, 0)
  return Object.entries(total).map(([name, bytes]) => ({ name, bytes, share: bytes / all })).sort((a, b) => b.bytes - a.bytes)
}

// Small shares must not round down to a plain zero.
export const percent = share => (share > 0 && share < 0.001 ? '<0.1%' : `${(share * 100).toFixed(share < 0.1 ? 1 : 0)}%`)

// Projects on one side, skills on the other. Skills used most come first, the rest follow their project.
export function skillLinks(projects) {
  const left = projects.filter(p => p.techStack?.length)
  const uses = {}
  for (const p of left) for (const s of p.techStack) (uses[s] ??= []).push(p.id)
  return { projects: left.map(p => ({ id: p.id, name: p.title, skills: p.techStack })), skills: Object.entries(uses).map(([name, ids]) => ({ name, ids })).sort((a, b) => b.ids.length - a.ids.length) }
}

// Score of level `row` against level `col` (1 to 5), or null when they did not play.
// In the data, `b` is the stronger level and the wins are its wins.
export function levelScore(results, row, col) {
  const r = results.find(x => (x.a === row && x.b === col) || (x.a === col && x.b === row))
  if (!r || row === col) return null
  const [w, l] = r.b === row ? [r.wins, r.losses] : [r.losses, r.wins]
  return { w, d: r.draws, l, n: r.games, score: (w + r.draws / 2) / r.games }
}
