// Collects every indexable path for the sitemap. Static routes come from
// src/data/siteMeta.js. Routes generated from data (project pages, blog posts)
// are added by their own helpers below as those features land.
import { ROUTES } from '../../src/data/siteMeta.js'

export function collectRoutes() {
  return Object.keys(ROUTES).map(path => ({ path }))
}
