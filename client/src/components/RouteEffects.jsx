import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { studiesVi } from '../data/content.vi'
import posts from '../data/posts.json'
import { SITE_NAME, absoluteUrl, resolveRoute } from '../data/siteMeta'
import { useLanguage } from '../i18n/context'

const NAV_KEYS = { '/about': 'nav.about', '/games': 'nav.games', '/projects': 'nav.projects', '/resume': 'nav.resume', '/contact': 'nav.contact', '/blog': 'nav.devlog', '/history': 'nav.history' }

// The browser tab follows the language. Link previews and search results stay English.
function tabTitle(route, lang, t) {
  if (lang !== 'vi') return route.title
  if (route.known && route.path === '/') return t('title.home')
  const slug = route.path.split('/')[2]
  const name = !route.known ? t('title.notFound')
    : NAV_KEYS[route.path] ? t(NAV_KEYS[route.path])
      : route.path.startsWith('/projects/') ? studiesVi[slug]?.title
        : posts.find(p => p.slug === slug)?.vi?.title
  return name ? `${name} | ${SITE_NAME}` : route.title
}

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
  const { t, lang } = useLanguage()

  useEffect(() => {
    document.title = tabTitle(resolveRoute(pathname), lang, t)
  }, [pathname, lang, t])

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window ? 'instant' : 'auto' })

    const route = resolveRoute(pathname)
    const { title, description, known } = route
    const url = absoluteUrl(known ? route.path : '/')
    const image = absoluteUrl(route.ogImage)

    setMeta('meta[name="description"]', metaTag('name', 'description'), description)
    setMeta('meta[property="og:title"]', metaTag('property', 'og:title'), title)
    setMeta('meta[property="og:description"]', metaTag('property', 'og:description'), description)
    setMeta('meta[property="og:url"]', metaTag('property', 'og:url'), url)
    setMeta('meta[property="og:image"]', metaTag('property', 'og:image'), image)
    setMeta('meta[property="og:image:alt"]', metaTag('property', 'og:image:alt'), `${route.heading} | ${SITE_NAME}`)
    setMeta('meta[name="twitter:title"]', metaTag('name', 'twitter:title'), title)
    setMeta('meta[name="twitter:description"]', metaTag('name', 'twitter:description'), description)
    setMeta('meta[name="twitter:image"]', metaTag('name', 'twitter:image'), image)
    setMeta('link[rel="canonical"]', () => {
      const el = document.createElement('link')
      el.rel = 'canonical'
      return el
    }, url)
    setMeta('meta[name="robots"]', metaTag('name', 'robots'), known ? 'index, follow' : 'noindex')
  }, [pathname])

  return null
}
