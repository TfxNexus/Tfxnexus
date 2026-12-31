// Runs after `vite build`. Writes dist/<route>/index.html for every known route with that
// page's title, description, canonical link and social image already in the HTML, because
// link previews (Discord, LinkedIn, Facebook...) do not run JavaScript. React still takes
// over as usual in the browser. Any other address gets dist/404.html with a real 404 status.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { NOT_FOUND, SITE_NAME, absoluteUrl, allRoutes } from '../src/data/siteMeta.js'

const escapeHtml = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function renderMeta(html, path, route) {
  const swap = (pattern, value) => {
    if (!pattern.test(html)) throw new Error(`index.html is missing ${pattern}`)
    html = html.replace(pattern, (_, before, after) => before + escapeHtml(value) + after)
  }
  const meta = (attr, name, value) => swap(new RegExp(`(<meta ${attr}="${name}" content=")[^"]*(")`), value)

  swap(/(<title>)[^<]*(<\/title>)/, route.title)
  swap(/(<link rel="canonical" href=")[^"]*(")/, absoluteUrl(path))
  meta('name', 'description', route.description)
  meta('property', 'og:title', route.title)
  meta('property', 'og:description', route.description)
  meta('property', 'og:url', absoluteUrl(path))
  meta('property', 'og:image', absoluteUrl(route.ogImage))
  meta('property', 'og:image:alt', `${route.heading} | ${SITE_NAME}`)
  meta('name', 'twitter:title', route.title)
  meta('name', 'twitter:description', route.description)
  meta('name', 'twitter:image', absoluteUrl(route.ogImage))
  return html
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = join(dirname(fileURLToPath(import.meta.url)), '../dist')
  const html = readFileSync(join(dist, 'index.html'), 'utf8')
  const routes = Object.entries(allRoutes()).filter(([path]) => path !== '/')
  for (const [path, route] of routes) {
    mkdirSync(join(dist, path), { recursive: true })
    writeFileSync(join(dist, path, 'index.html'), renderMeta(html, path, route))
  }
  writeFileSync(join(dist, '404.html'), renderMeta(html, '/', NOT_FOUND))
  console.log(`prerender-meta: ${routes.length} pages`)
}
