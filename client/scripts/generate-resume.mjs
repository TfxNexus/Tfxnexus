// Builds public/resume.pdf from src/data/resume.json (plus name, tagline, bio and
// contact details from src/data/profile.json). Edit those files, run
// `npm run generate:resume`, commit the PDF and scripts/resume.lock.
// A test fails when the lock no longer matches the data, so the PDF cannot go stale.
import { createHash } from 'node:crypto'
import { createWriteStream, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import PDFDocument from 'pdfkit'
import { SITE } from '../src/data/siteMeta.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const file = rel => join(root, rel)
const SOURCES = ['src/data/resume.json', 'src/data/profile.json']

export function sourceHash() {
  const h = createHash('sha256')
  for (const rel of SOURCES) h.update(readFileSync(file(rel), 'utf8'))
  return h.digest('hex')
}

const read = rel => JSON.parse(readFileSync(file(rel), 'utf8'))

const INK = '#1D1826'
const SOFT = '#4F485C'
const ACCENT = '#3550D6'
const M = 46

export function buildPdf(outPath) {
  const resume = read('src/data/resume.json')
  const profile = read('src/data/profile.json')
  const width = 595.28 - M * 2

  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 40, bottom: 36, left: M, right: M },
    info: {
      Title: `${profile.name} Resume`,
      Author: profile.name,
      Subject: profile.tagline,
      CreationDate: new Date('2026-01-01T00:00:00Z'),
    },
  })
  const done = new Promise((resolve, reject) => {
    const out = createWriteStream(outPath)
    doc.pipe(out)
    out.on('finish', resolve)
    out.on('error', reject)
  })

  const heading = label => {
    doc.moveDown(0.7)
    doc.font('Helvetica-Bold').fontSize(9.5).fillColor(ACCENT).text(label.toUpperCase())
    const y = doc.y + 1
    doc.moveTo(M, y).lineTo(M + width, y).lineWidth(0.5).strokeColor('#CFC6DA').stroke()
    doc.moveDown(0.35)
    doc.fillColor(INK)
  }

  doc.font('Helvetica-Bold').fontSize(24).fillColor(INK).text(profile.name)
  doc.font('Helvetica').fontSize(12).fillColor(ACCENT).text(profile.tagline)
  const github = profile.contact.github.replace(/^https?:\/\//, '')
  const site = SITE.replace(/^https?:\/\//, '')
  doc.moveDown(0.2).fontSize(9).fillColor(SOFT)
    .text([profile.contact.email, github, site, resume.location].filter(Boolean).join('  |  '))

  heading('Summary')
  doc.font('Helvetica').fontSize(10).fillColor(INK).text(profile.bio, { lineGap: 1.5 })

  if (resume.experience.length) {
    heading('Experience')
    for (const e of resume.experience) {
      doc.font('Helvetica-Bold').fontSize(10.5).fillColor(INK).text(`${e.title}, ${e.company}`)
      doc.font('Helvetica').fontSize(9).fillColor(SOFT).text(e.period)
      if (e.description) doc.fontSize(10).fillColor(INK).text(e.description, { lineGap: 1.5 })
      doc.moveDown(0.3)
    }
  }

  heading('Education')
  for (const e of resume.education) {
    doc.font('Helvetica-Bold').fontSize(10.5).fillColor(INK).text(`${e.degree}, ${e.institution}`)
    doc.font('Helvetica').fontSize(9).fillColor(SOFT).text([e.period, e.note].filter(Boolean).join('  |  '))
  }

  heading('Projects')
  for (const p of resume.projects) {
    const tech = p.tech?.length ? `  |  ${p.tech.join(', ')}` : ''
    doc.font('Helvetica-Bold').fontSize(10.5).fillColor(INK).text(p.title, { continued: Boolean(tech) })
    if (tech) doc.font('Helvetica').fontSize(9).fillColor(SOFT).text(tech)
    const line = p.link ? `${p.summary} ${p.link}` : p.summary
    doc.font('Helvetica').fontSize(10).fillColor(INK).text(`\u2022  ${line}`, { indent: 0, lineGap: 1.5 })
    doc.moveDown(0.35)
  }

  heading('Skills')
  doc.font('Helvetica').fontSize(10).fillColor(INK).text(resume.skills.join(', '))

  if (resume.interests) {
    heading('Interests')
    doc.font('Helvetica').fontSize(10).fillColor(INK).text(resume.interests)
  }

  doc.end()
  return done
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await buildPdf(file('public/resume.pdf'))
  writeFileSync(file('scripts/resume.lock'), sourceHash() + '\n')
  console.log('wrote public/resume.pdf and scripts/resume.lock')
}
