import { describe, expect, it } from 'vitest'
import { ACHIEVEMENTS, unlock } from './achievements'

describe('achievements', () => {
  it('unlocks each one once, and the last brings the bonus', () => {
    expect(unlock([], 'games')).toEqual(['games'])
    expect(unlock(['games'], 'games')).toEqual([])
    expect(unlock(ACHIEVEMENTS.slice(0, -2), ACHIEVEMENTS.at(-2))).toEqual([ACHIEVEMENTS.at(-2), 'all'])
  })
})
