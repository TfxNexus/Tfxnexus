import { caseStudies } from './caseStudies.js'
import posts from './posts.json' with { type: 'json' }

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
  '/games': {
    title: 'Games | Johnny Tran',
    heading: 'Games',
    description: 'The games Johnny Tran plays, with ranks, live stats and profile links.',
    ogImage: '/og/games.png',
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
  '/deepforge': {
    title: 'Play Deepforge | Johnny Tran',
    heading: 'Play Deepforge',
    description: 'Play Deepforge, an idle mining game by Johnny Tran, right in your browser.',
    ogImage: '/og/deepforge.png',
  },
  '/chess': {
    title: 'Play Chess | Johnny Tran',
    heading: 'Play Chess',
    description: 'Play Knightfall, a chess app by Johnny Tran with a from-scratch rules engine and computer opponent. Runs in your browser.',
    ogImage: '/og/chess.png',
  },
  '/contact': {
    title: 'Contact | Johnny Tran',
    heading: 'Contact',
    description: 'Send Johnny Tran a message about internships, projects or a game of chess.',
    ogImage: '/og/contact.png',
  },
  '/blog': {
    title: 'Devlog | Johnny Tran',
    heading: 'Devlog',
    description: 'Notes from Johnny Tran on building web apps, games and a chess engine, with an RSS feed.',
    ogImage: '/og/blog.png',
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

const clip = (text, max = 160) => {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 3)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[ ,.;:]+$/, '') + '...'
}

// Routes generated from data. Each helper returns { '/path': meta }.
function projectRoutes() {
  return Object.fromEntries(
    caseStudies.map(study => [
      `/projects/${study.id}`,
      {
        title: `${study.title} | ${SITE_NAME}`,
        heading: study.title,
        description: clip(study.summary),
        ogImage: `/og/project-${study.id}.png`,
      },
    ]),
  )
}

function blogRoutes() {
  return Object.fromEntries(
    posts.map(post => [
      `/blog/${post.slug}`,
      {
        title: `${post.title} | ${SITE_NAME}`,
        heading: post.title,
        description: clip(post.description),
        ogImage: `/og/blog-${post.slug}.png`,
      },
    ]),
  )
}

export const dynamicRoutes = () => ({ ...projectRoutes(), ...blogRoutes() })

// Every indexable route, static and generated. Used by the sitemap and image scripts.
export const allRoutes = () => ({ ...ROUTES, ...dynamicRoutes() })

export function resolveRoute(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  const hit = allRoutes()[path]
  if (hit) return { path, ...hit, known: true }
  return { path: '/', ...NOT_FOUND, known: false }
}

export const absoluteUrl = path => SITE + path
