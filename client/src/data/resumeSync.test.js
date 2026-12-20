import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import resume from './resume.json'
import { caseStudies } from './caseStudies'
import { sourceHash } from '../../scripts/generate-resume.mjs'

const read = rel => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8')

describe('resume single source of truth', () => {
  it('has a resume.pdf built from the current resume.json and profile.json', () => {
    const lock = read('../../scripts/resume.lock').trim()
    expect(lock, 'resume data changed: run npm run generate:resume and commit the PDF').toBe(sourceHash())
  })

  it('keeps the server copy of resume.json identical to the client copy', () => {
    expect(JSON.parse(read('../../../server/data/resume.json'))).toEqual(resume)
  })

  it('only links projects to case studies that exist', () => {
    const ids = new Set(caseStudies.map(c => c.id))
    for (const p of resume.projects) {
      if (p.caseStudyId) expect(ids.has(p.caseStudyId), p.title).toBe(true)
    }
  })
})
