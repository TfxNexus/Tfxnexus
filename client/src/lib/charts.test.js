import { describe, expect, it } from 'vitest'
import { results } from '../../scripts/snapshot-history.mjs'
import saved from '../data/chess-results.json'
import languages from '../data/languages.json'
import levels from '../data/knightfall-levels.json'
import projects from '../data/projects.json'
import { addUp, languageShares, levelScore, percent, skillLinks } from './charts'

const game = (mine, theirs, extra) => ({ end_time: 1767300000, rated: true, rules: 'chess', time_class: 'blitz', white: { username: 'Me', result: mine }, black: { username: 'you', result: theirs }, ...extra })

describe('chess results', () => {
  it('sorts games into wins, draws and losses by colour', () => {
    const swap = g => ({ ...g, white: g.black, black: g.white })
    const r = results([game('win', 'timeout'), game('repetition', 'repetition'), game('resigned', 'win'), swap(game('win', 'checkmated'))], 'me')
    expect(r).toEqual({ since: '2026-01', classes: { blitz: { white: [1, 1, 1], black: [1, 0, 0], wins: { timeout: 1, checkmated: 1 } } } })
  })

  it('leaves out unrated, aborted and variant games', () => {
    expect(results([game('win', 'timeout', { rated: false }), game('win', 'timeout', { rules: 'chess960' }), game('aborted', 'aborted')], 'me')).toBeNull()
  })

  it('has saved data whose wins match how they ended', () => {
    for (const c of Object.values(saved.classes)) {
      expect(Object.values(c.wins).reduce((a, b) => a + b, 0)).toBe(addUp([c.white, c.black])[0])
    }
  })
})

describe('project graphs', () => {
  it('turns bytes into shares that add up to one', () => {
    const shares = languageShares(Object.values(languages.repos))
    expect(shares.reduce((a, l) => a + l.share, 0)).toBeCloseTo(1)
    expect(languageShares([{ A: 1 }, { A: 1, B: 6 }]).map(l => [l.name, l.share])).toEqual([['B', 0.75], ['A', 0.25]])
    expect([percent(0.0004), percent(0.052), percent(0.5)]).toEqual(['<0.1%', '5.2%', '50%'])
  })

  it('links every listed skill to its projects', () => {
    const map = skillLinks(projects)
    expect(map.skills.reduce((n, s) => n + s.ids.length, 0)).toBe(map.projects.reduce((n, p) => n + p.skills.length, 0))
  })

  it('reads the level table from both sides', () => {
    expect(Math.round(levelScore(levels.results, 2, 1).score * 100)).toBe(92)
    for (let a = 1; a <= 5; a++) for (let b = 1; b <= 5; b++) {
      if (a !== b) expect(levelScore(levels.results, a, b).score + levelScore(levels.results, b, a).score).toBeCloseTo(1)
      else expect(levelScore(levels.results, a, b)).toBeNull()
    }
  })
})
