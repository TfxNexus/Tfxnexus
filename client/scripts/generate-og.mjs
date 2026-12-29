// Renders one 1200x630 social image per route into public/og/.
// Run with `npm run generate:og` after adding or renaming a route, then commit
// the PNGs. It is not part of the build, so deploys never need this tool.
// The home page has its own photo: see generate-og-home.mjs.
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import { allRoutes, DEFAULT_OG_IMAGE } from '../src/data/siteMeta.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const fonts = ['BricolageGrotesque_700Bold.ttf', 'BricolageGrotesque_500Medium.ttf', 'JetBrainsMono_500Medium.ttf']
  .map(f => join(root, 'scripts/fonts', f))

// Dark theme tokens from src/index.css.
const C = { bg: '#110E16', text: '#F2EEF6', muted: '#B3ACBD', accent: '#8FA8FF' }

const escapeXml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function wrap(text, maxChars, maxLines) {
  const lines = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    if ((line + ' ' + word).trim().length > maxChars && line) {
      lines.push(line)
      line = word
    } else {
      line = (line + ' ' + word).trim()
    }
  }
  if (line) lines.push(line)
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines)
    kept[maxLines - 1] = kept[maxLines - 1].replace(/[ ,.;:]*$/, '') + '...'
    return kept
  }
  return lines
}

export function ogSvg({ heading, description, path }) {
  const long = heading.length > 14
  const headLines = long ? wrap(heading, 24, 2) : [heading]
  const size = long ? 60 : 92
  const headY = long ? 285 : 330
  const lastHeadY = headY + (headLines.length - 1) * 70
  const descStart = lastHeadY + (long ? 75 : 90)
  const lines = wrap(description, 44, 3)
  const rings = [250, 190, 130, 70]
    .map((r, i) => `<ellipse cx="930" cy="200" rx="${r * 1.9}" ry="${r * 1.35}" fill="none" stroke="${C.accent}" stroke-opacity="${0.12 + i * 0.16}" stroke-width="3"/>`)
    .join('')
  const head = headLines
    .map((l, i) => `<text x="80" y="${headY + i * 70}" font-family="Bricolage Grotesque" font-weight="700" font-size="${size}" fill="${C.text}">${escapeXml(l)}</text>`)
    .join('')
  const desc = lines
    .map((l, i) => `<text x="84" y="${descStart + i * 42}" font-family="Bricolage Grotesque" font-weight="500" font-size="30" fill="${C.muted}">${escapeXml(l)}</text>`)
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${C.bg}"/>${rings}
<text x="84" y="${headY - 140}" font-family="JetBrains Mono" font-weight="500" font-size="24" fill="${C.accent}">tfxnexus.vercel.app${path === '/' ? '' : escapeXml(path.length > 40 ? path.slice(0, 37) + '...' : path)}</text>
${head}
${desc}
<text x="84" y="590" font-family="Bricolage Grotesque" font-weight="700" font-size="28" fill="${C.text}">Johnny Tran</text>
</svg>`
}

export function renderPng(route) {
  const resvg = new Resvg(ogSvg(route), {
    font: { fontFiles: fonts, loadSystemFonts: false },
  })
  return resvg.render().asPng()
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  mkdirSync(join(root, 'public/og'), { recursive: true })
  let count = 0
  for (const [path, route] of Object.entries(allRoutes())) {
    if (route.ogImage === DEFAULT_OG_IMAGE) continue
    writeFileSync(join(root, 'public', route.ogImage), renderPng({ ...route, path }))
    count++
  }
  console.log(`og images: ${count} written`)
}
