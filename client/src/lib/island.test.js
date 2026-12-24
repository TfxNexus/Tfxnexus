import { describe, expect, it } from 'vitest'
import { SIZE, island } from './island'

describe('island preview', () => {
  it('gives the same map for the same seed, with sea at the corners', () => {
    const map = island(42)
    expect(map).toEqual(island(42))
    expect(map).not.toEqual(island(43))
    expect(map[0]).toBe('water')
    expect(map[SIZE * SIZE - 1]).toBe('water')
  })
})
