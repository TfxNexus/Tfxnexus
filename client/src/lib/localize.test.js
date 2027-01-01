import { describe, expect, it } from 'vitest'
import { caseStudies } from '../data/caseStudies'
import { educationVi, linksVi, projectsVi, studiesVi } from '../data/content.vi'
import projects from '../data/projects.json'
import resume from '../data/resume.json'
import en from '../i18n/en'
import { ROWS } from './statRows'
import { localizeProject, localizeStudy } from './localize'

const TEXT = ['title', 'context', 'summary', 'problem', 'solution', 'learned', 'change']
const numbers = text => (text.match(/\d+/g) ?? []).sort().join()

describe('Vietnamese project text', () => {
  it('covers every project and case study, with no leftovers', () => {
    expect(Object.keys(projectsVi).sort()).toEqual(projects.map(p => p.id).sort())
    expect(Object.keys(studiesVi).sort()).toEqual(caseStudies.map(c => c.id).sort())
  })

  it('has the same parts and the same numbers as the English text', () => {
    const same = (vi, en, where) => {
      expect(vi, where).toBeTruthy()
      expect(numbers(vi), where).toBe(numbers(en))
    }
    for (const p of projects) same(projectsVi[p.id].description, p.description, p.id)
    for (const study of caseStudies) {
      const vi = studiesVi[study.id]
      for (const key of TEXT) {
        if (study[key]) same(vi[key], study[key], `${study.id} ${key}`)
        else expect(vi[key], `${study.id} ${key}`).toBeUndefined()
      }
      for (const key of ['highlights', 'flow', 'screenshots']) expect(vi[key]?.length, `${study.id} ${key}`).toBe(study[key]?.length)
      study.highlights.forEach((text, i) => same(vi.highlights[i], text, `${study.id} highlight ${i}`))
      for (const link of study.links ?? []) expect(linksVi[link.label], link.label).toBeTruthy()
    }
  })

  it('covers the schools, stat names and game filters', () => {
    expect(educationVi.map(e => Object.keys(e).sort())).toEqual(resume.education.map(e => Object.keys(e).sort()))
    const games = projects.filter(p => p.category !== 'Projects')
    const labels = [
      ...Object.values(ROWS).flatMap(rows => rows({}).map(([label]) => label)),
      ...games.flatMap(g => [g.stats.label, ...(g.stats.fallback ?? []).map(r => r.label)]),
    ]
    for (const label of labels.filter(Boolean)) expect(en[`stat.${label}`], label).toBeTruthy()
    for (const g of games) expect(en[`projects.sub.${g.subcategory}`], g.subcategory).toBeTruthy()
  })

  it('leaves English alone and keeps images and addresses in Vietnamese', () => {
    const study = caseStudies.find(c => c.id === 'wildlands')
    expect(localizeStudy(study, 'en')).toBe(study)
    expect(localizeProject(projects[0], 'en')).toBe(projects[0])
    const vi = localizeStudy(study, 'vi')
    expect(vi.screenshots.map(s => s.src)).toEqual(study.screenshots.map(s => s.src))
    expect(vi.links.map(l => l.href)).toEqual(study.links.map(l => l.href))
    expect(vi.links[0].label).toBe('Tải về')
  })
})
