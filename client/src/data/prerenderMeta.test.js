// @vitest-environment jsdom
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { renderMeta } from '../../scripts/prerender-meta.mjs'
import { allRoutes } from './siteMeta'

describe('prerendered page metadata', () => {
  const html = readFileSync('index.html', 'utf8')

  it('gives every route its own title, canonical link and social image without JavaScript', () => {
    for (const [path, route] of Object.entries(allRoutes())) {
      const doc = new DOMParser().parseFromString(renderMeta(html, path, route), 'text/html')
      const content = sel => doc.querySelector(sel)?.getAttribute('content')
      expect(doc.title).toBe(route.title)
      expect(doc.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(`https://tfxnexus.vercel.app${path}`)
      expect(content('meta[property="og:image"]')).toBe(`https://tfxnexus.vercel.app${route.ogImage}`)
      expect(content('meta[name="twitter:description"]')).toBe(route.description)
    }
  })
})
