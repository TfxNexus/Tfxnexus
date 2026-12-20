// Single source of truth for per-route metadata.
// Read by RouteEffects (browser) and by scripts/generate-sitemap.mjs and
// scripts/generate-og.mjs (Node), so keep this file free of JSX and import.meta.env.
//
// To add a page: add an entry to ROUTES, then run `npm run generate:seo`
// (also runs automatically before `npm run build`) and `npm run generate:og`.

export const SITE = 'https://tfxnexus.vercel.app'
export const SITE_NAME = 'Johnny Tran'
export const DEFAULT_OG_IMAGE = '/og.png'

export const ROUTES = {
  '/': {
    title: 'Johnny Tran | Web & Games Developer',
    heading: 'Johnny Tran',
    description: 'Johnny Tran is a web and games developer and RMIT University student. React, Node and SQL projects, plus competitive osu!.',
    ogImage: '/og.png',
  },
  '/about': {
    title: 'About | Johnny Tran',
    heading: 'About',
    description: 'About Johnny Tran: RMIT Information Technology student, web developer and competitive gamer based in Vietnam.',
    ogImage: '/og/about.png',
  },
  '/projects': {
    title: 'Projects | Johnny Tran',
    heading: 'Projects',
    description: 'Web projects and live game stats by Johnny Tran, built with React, Express and SQL.',
    ogImage: '/og/projects.png',
  },
  '/resume': {
    title: 'Resume | Johnny Tran',
    heading: 'Resume',
    description: 'Resume, case studies and skills of Johnny Tran: Selenium testing, CI/CD pipelines, React, Node and SQL.',
    ogImage: '/og/resume.png',
  },
  '/chess': {
    title: 'Play Chess | Johnny Tran',
    heading: 'Play Chess',
    description: 'Play Knightfall, a chess app by Johnny Tran with a from-scratch rules engine and computer opponent. Runs in your browser.',
    ogImage: '/og/chess.png',
  },
  '/history': {
    title: 'History | Johnny Tran',
    heading: 'History',
    description: 'A timeline of Johnny Tran from Bangkok to Ho Chi Minh City, osu!, first code and RMIT.',
    ogImage: '/og/history.png',
  },
}

export const NOT_FOUND = {
  title: 'Page not found | Johnny Tran',
  heading: 'Page not found',
  description: 'This page does not exist.',
  ogImage: DEFAULT_OG_IMAGE,
}

// Routes with a parameter (for example /projects/:id) are added here by the
// features that introduce them. Each resolver returns route metadata or null.
export const DYNAMIC_RESOLVERS = []

export function resolveRoute(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  if (path in ROUTES) return { path, ...ROUTES[path], known: true }
  for (const resolve of DYNAMIC_RESOLVERS) {
    const hit = resolve(path)
    if (hit) return { path, ...hit, known: true }
  }
  return { path: '/', ...NOT_FOUND, known: false }
}

export const absoluteUrl = path => SITE + path
