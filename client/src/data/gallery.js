import projects from './projects.json'
import { caseStudies } from './caseStudies'

// Tiles for the home page gallery: { id, title, src, to }.
// Knightfall and the pipeline have no /art/<id>.svg of their own.
const ART = { knightfall: '/screenshots/knightfall/game.webp', 'rmit-store-pipeline': '/art/ci-pipeline.svg' }

const tile = (p, to) => ({ id: p.id, title: p.title, src: ART[p.id] ?? `/art/${p.id}.svg`, to })

const buildLink = p => {
  const study = caseStudies.find(c => c.projectId === p.id)
  return study ? `/projects/${study.id}` : '/projects'
}

export const gameTiles = projects.filter(p => p.category !== 'Projects').map(p => tile(p, '/games'))
export const buildTiles = [
  ...projects.filter(p => p.category === 'Projects').map(p => tile(p, buildLink(p))),
  tile({ id: 'saigon', title: 'Ho Chi Minh City' }, '/history'),
  tile({ id: 'bangkok', title: 'Bangkok' }, '/history'),
]
