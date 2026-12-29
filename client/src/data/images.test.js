import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { caseStudies } from './caseStudies'
import { buildTiles, gameTiles } from './gallery'

const projects = JSON.parse(readFileSync('src/data/projects.json', 'utf8'))

describe('project images', () => {
  it('every referenced image exists in public/', () => {
    const paths = [
      ...projects.map(p => p.imageUrl),
      ...[...gameTiles, ...buildTiles].map(tile => tile.src),
      ...caseStudies.flatMap(c => [c.image, ...(c.screenshots ?? []).map(s => s.src)]),
    ].filter(path => path?.startsWith('/'))
    expect(paths.filter(path => !existsSync(`public${path}`))).toEqual([])
  })
})
