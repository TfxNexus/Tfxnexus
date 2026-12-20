import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE = 'https://tfxnexus.vercel.app'

const META = {
  '/': {
    title: 'Johnny Tran | Web & Games Developer',
    description: 'Johnny Tran is a web and games developer and RMIT University student. React, Node and SQL projects, plus competitive osu!.',
  },
  '/about': {
    title: 'About | Johnny Tran',
    description: 'About Johnny Tran: RMIT Information Technology student, web developer and competitive gamer based in Vietnam.',
  },
  '/projects': {
    title: 'Projects | Johnny Tran',
    description: 'Web projects and live game stats by Johnny Tran, built with React, Express and SQL.',
  },
  '/resume': {
    title: 'Resume | Johnny Tran',
    description: 'Resume, case studies and skills of Johnny Tran: Selenium testing, CI/CD pipelines, React, Node and SQL.',
  },
  '/chess': {
    title: 'Play Chess | Johnny Tran',
    description: 'Play Knightfall, a chess app by Johnny Tran with a from-scratch rules engine and computer opponent. Runs in your browser.',
  },
  '/history': {
    title: 'History | Johnny Tran',
    description: 'A timeline of Johnny Tran from Bangkok to Ho Chi Minh City, osu!, first code and RMIT.',
  },
}
const NOT_FOUND = { title: 'Page not found | Johnny Tran', description: 'This page does not exist.' }

function setMeta(selector, create, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(el.tagName === 'LINK' ? 'href' : 'content', value)
}

const metaTag = (attr, name) => () => {
  const el = document.createElement('meta')
  el.setAttribute(attr, name)
  return el
}

export function RouteEffects() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window ? 'instant' : 'auto' })

    const known = pathname in META
    const { title, description } = known ? META[pathname] : NOT_FOUND
    const url = SITE + (known ? pathname : '/')

    document.title = title
    setMeta('meta[name="description"]', metaTag('name', 'description'), description)
    setMeta('meta[property="og:title"]', metaTag('property', 'og:title'), title)
    setMeta('meta[property="og:description"]', metaTag('property', 'og:description'), description)
    setMeta('meta[property="og:url"]', metaTag('property', 'og:url'), url)
    setMeta('link[rel="canonical"]', () => {
      const el = document.createElement('link')
      el.rel = 'canonical'
      return el
    }, url)
    setMeta('meta[name="robots"]', metaTag('name', 'robots'), known ? 'index, follow' : 'noindex')
  }, [pathname])

  return null
}
