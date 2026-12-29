import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { caseStudies } from './caseStudies'
import credits from './photoCredits.json'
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

  it('every photo is either credited or one of my own images', () => {
    const own = ['osu', 'youtube', 'knightfall', 'deepforge', 'wildlands', 'portfolio-v2']
    const files = readdirSync('public/photos').map(f => f.replace('.webp', ''))
    expect(files.sort()).toEqual([...own, ...credits.map(c => c.id)].sort())
    for (const c of credits) expect(c.author && c.license && c.licenseUrl && c.source, c.id).toBeTruthy()
  })
})
