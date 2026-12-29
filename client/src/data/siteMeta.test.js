import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { DEFAULT_OG_IMAGE, NOT_FOUND, SITE, allRoutes, resolveRoute } from './siteMeta'

const publicPath = rel => fileURLToPath(new URL(`../../public${rel}`, import.meta.url))

// Width and height from the file header. Throws if it is neither a PNG nor a JPEG.
function imageSize(buf) {
  if (buf.subarray(1, 4).toString('ascii') === 'PNG') return [buf.readUInt32BE(16), buf.readUInt32BE(20)]
  if (buf.readUInt16BE(0) !== 0xffd8) throw new Error('not a PNG or JPEG')
  let i = 2
  while (![0xffc0, 0xffc2].includes(buf.readUInt16BE(i))) i += 2 + buf.readUInt16BE(i + 2)
  return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)]
}

describe('siteMeta', () => {
  it('gives every route a title, heading, description and social image', () => {
    for (const [path, route] of Object.entries(allRoutes())) {
      expect(path.startsWith('/'), path).toBe(true)
      expect(route.title.length, `${path} title`).toBeLessThanOrEqual(70)
      expect(route.heading, `${path} heading`).toBeTruthy()
      expect(route.description.length, `${path} description`).toBeLessThanOrEqual(170)
      expect(route.ogImage, `${path} ogImage`).toMatch(/^\/.+\.(png|jpg)$/)
    }
  })

  it('has a 1200x630 image on disk for every route image', () => {
    for (const [path, route] of Object.entries(allRoutes())) {
      const file = publicPath(route.ogImage)
      expect(existsSync(file), `${path}: missing ${route.ogImage}, run npm run generate:og`).toBe(true)
      expect(imageSize(readFileSync(file)), route.ogImage).toEqual([1200, 630])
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
    expect(resolveRoute('/about/')).toMatchObject({ known: true, path: '/about' })
    expect(resolveRoute('/nope')).toMatchObject({ known: false, title: NOT_FOUND.title, ogImage: DEFAULT_OG_IMAGE })
  })
})
