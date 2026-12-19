import { describe, it, expect } from 'vitest'
import { ROWS, cleanRows } from './statRows'

describe('stat rows', () => {
  it('formats osu! stats', () => {
    const rows = cleanRows(ROWS.osu({ rank: 3022, countryRank: 31, pp: '11808', accuracy: '99.12' }))
    expect(rows).toEqual([
      ['Global rank', '#3,022'],
      ['Country rank', '#31'],
      ['PP', '11,808pp'],
      ['Accuracy', '99.12%'],
    ])
  })

  it('drops missing values instead of rendering undefined', () => {
    const rows = cleanRows(ROWS.osu({ rank: null, pp: null }))
    expect(rows).toEqual([])
  })

  it('formats YouTube counts with K', () => {
    const rows = cleanRows(ROWS.youtube({ subscribers: 1400, videos: 40, views: 12000 }))
    expect(rows).toContainEqual(['Subscribers', '1.4K'])
    expect(rows).toContainEqual(['Views', '12.0K'])
  })

  it('removes NaN and empty strings', () => {
    expect(cleanRows([['a', NaN], ['b', ''], ['c', 0]])).toEqual([['c', 0]])
  })
})
