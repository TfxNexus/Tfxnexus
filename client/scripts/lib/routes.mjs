// Collects every indexable path for the sitemap from src/data/siteMeta.js,
// which already includes routes generated from data (project pages, blog posts).
import { allRoutes } from '../../src/data/siteMeta.js'

export function collectRoutes() {
  return Object.keys(allRoutes()).map(path => ({ path }))
}
