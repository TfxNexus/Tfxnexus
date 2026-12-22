// Writes public/sitemap.xml and public/robots.txt from src/data/siteMeta.js.
// Runs before every build (see the `prebuild` script), so new routes never need
// a hand-edited sitemap. <lastmod> comes from git history when git is available
// and is left out otherwise, because a wrong date is worse than none.
import { execFileSync } from 'node:child_process'
import { existsSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { SITE } from '../src/data/siteMeta.js'
import { collectRoutes } from './lib/routes.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

// Files whose last change means the page changed. Paths are relative to client/.
const SOURCES = {
  '/': ['src/pages/HomePage.jsx', 'src/data/profile.json'],
  '/about': ['src/pages/AboutPage.jsx', 'src/data/profile.json'],
  '/projects': ['src/pages/ProjectsPage.jsx', 'src/data/projects.json'],
  '/resume': ['src/pages/ResumePage.jsx', 'src/data/resume.json', 'src/data/caseStudies.js'],
  '/history': ['src/pages/HistoryPage.jsx'],
  '/blog': ['content/posts', 'src/pages/BlogPage.jsx'],
  '/contact': ['src/pages/ContactPage.jsx'],
  '/chess': ['src/pages/ChessPage.jsx'],
}

function sourcesFor(path) {
  if (path.startsWith('/blog/')) return [`content/posts/${path.slice('/blog/'.length)}.md`]
  if (path.startsWith('/projects/')) return ['src/data/caseStudies.js', 'src/pages/ProjectDetailPage.jsx']
  return SOURCES[path]
}

function lastModified(paths) {
  const existing = (paths || []).filter(p => existsSync(join(root, p)))
  if (!existing.length) return null
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...existing], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null
  } catch {
    return null
  }
}

const escapeXml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function buildSitemap(routes, site = SITE) {
  const urls = routes.map(({ path, lastmod }) => {
    const mod = lastmod ? `<lastmod>${lastmod}</lastmod>` : ''
    return `  <url><loc>${escapeXml(site + path)}</loc>${mod}</url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
}

export function buildRobots(site = SITE) {
  return `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const routes = collectRoutes().map(r => ({ ...r, lastmod: r.lastmod || lastModified(sourcesFor(r.path)) }))
  writeFileSync(join(root, 'public/sitemap.xml'), buildSitemap(routes))
  writeFileSync(join(root, 'public/robots.txt'), buildRobots())
  console.log(`sitemap.xml: ${routes.length} urls`)
}
