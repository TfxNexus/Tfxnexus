import { describe, expect, it } from 'vitest'
import { Position } from '../engine/position'
import { perft } from '../engine/perft'

describe('perft', () => {
  it('matches the reference counts', () => {
    expect([1, 2, 3].map(d => perft(new Position(), d))).toEqual([20, 400, 8902])
    expect(perft(new Position('r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1'), 2)).toBe(2039)
  })
})
