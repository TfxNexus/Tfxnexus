import { describe, expect, it } from 'vitest'
import { validateContact } from './contactValidation'

describe('client contact validation', () => {
  it('accepts a good message', () => {
    expect(validateContact({ name: 'Ada', email: 'ada@example.com', message: 'Hello there, nice site.' })).toEqual({})
  })
  it('returns a code for each bad field', () => {
    expect(validateContact({ name: ' ', email: 'x@y', message: 'hi' })).toEqual({
      name: 'nameRequired',
      email: 'emailInvalid',
      message: 'messageShort',
    })
  })
  it('flags a message that is too long', () => {
    expect(validateContact({ name: 'A', email: 'a@b.co', message: 'x'.repeat(4001) }).message).toBe('messageLong')
  })
})
