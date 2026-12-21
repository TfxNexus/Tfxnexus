import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { DEFAULT_OG_IMAGE, NOT_FOUND, SITE, allRoutes, resolveRoute } from './siteMeta'

const publicPath = rel => fileURLToPath(new URL(`../../public${rel}`, import.meta.url))

describe('siteMeta', () => {
  it('gives every route a title, heading, description and social image', () => {
    for (const [path, route] of Object.entries(allRoutes())) {
      expect(path.startsWith('/'), path).toBe(true)
      expect(route.title.length, `${path} title`).toBeLessThanOrEqual(70)
      expect(route.heading, `${path} heading`).toBeTruthy()
      expect(route.description.length, `${path} description`).toBeLessThanOrEqual(170)
      expect(route.ogImage, `${path} ogImage`).toMatch(/^\/.+\.png$/)
    }
  })

  it('has a 1200x630 PNG on disk for every route image', () => {
    for (const [path, route] of Object.entries(allRoutes())) {
      const file = publicPath(route.ogImage)
      expect(existsSync(file), `${path}: missing ${route.ogImage}, run npm run generate:og`).toBe(true)
      const png = readFileSync(file)
      expect(png.subarray(1, 4).toString('ascii')).toBe('PNG')
      expect(png.readUInt32BE(16), `${route.ogImage} width`).toBe(1200)
      expect(png.readUInt32BE(20), `${route.ogImage} height`).toBe(630)
    }
  })

  it('keeps sitemap.xml in step with the routes', () => {
    const xml = readFileSync(publicPath('/sitemap.xml'), 'utf8')
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).sort()
    const expected = Object.keys(allRoutes()).map(p => SITE + p).sort()
    expect(locs, 'run npm run generate:seo').toEqual(expected)
  })

  it('creates a route for every case study', () => {
    expect(resolveRoute('/projects/knightfall-chess')).toMatchObject({ known: true, ogImage: '/og/project-knightfall-chess.png' })
    expect(resolveRoute('/projects/nope').known).toBe(false)
  })

  it('resolves known, trailing slash and unknown paths', () => {
    expect(resolveRoute('/chess')).toMatchObject({ known: true, path: '/chess' })
    expect(resolveRoute('/about/')).toMatchObject({ known: true, path: '/about' })
    expect(resolveRoute('/nope')).toMatchObject({ known: false, title: NOT_FOUND.title, ogImage: DEFAULT_OG_IMAGE })
  })
})
