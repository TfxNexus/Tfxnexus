import projects from './projects.json'
import { caseStudies } from './caseStudies'

// Tiles for the home page gallery: { id, title or titleKey, src, to }.
const tile = (p, to) => ({ id: p.id, title: p.title, src: `/photos/${p.id}.webp`, to })

const buildLink = p => {
  const study = caseStudies.find(c => c.projectId === p.id)
  return study ? `/projects/${study.id}` : '/projects'
}

export const gameTiles = projects.filter(p => p.category !== 'Projects').map(p => tile(p, '/games'))
export const buildTiles = [
  ...projects.filter(p => p.category === 'Projects').map(p => tile(p, buildLink(p))),
  { ...tile({ id: 'saigon' }, '/history'), titleKey: 'journey.saigon' },
  { ...tile({ id: 'bangkok' }, '/history'), titleKey: 'journey.bangkok' },
]
