import { describe, expect, it } from 'vitest'
import client from '../data/projects.json'
import server from '../../../server/data/projects.json'

// The server copy feeds the GitHub activity fallback.
describe('project lists', () => {
  it('has every client repo in the server copy', () => {
    const known = new Set(server.map(p => p.repoUrl))
    expect(client.filter(p => p.repoUrl && !known.has(p.repoUrl)).map(p => p.id)).toEqual([])
  })
})
