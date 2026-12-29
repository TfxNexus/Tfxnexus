// Serves dist/ the way Vercel will: the security headers and SPA rewrite from vercel.json.
// Playwright and Lighthouse CI both run against this, so the CSP is exercised for real.
// Usage: npm run build && node e2e/serve.mjs   (PORT defaults to 4173)
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync, createReadStream } from 'node:fs'
import { extname, join, normalize, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const client = resolve(fileURLToPath(new URL('..', import.meta.url)))
const dist = join(client, 'dist')
const port = Number(process.env.PORT) || 4173

if (!existsSync(join(dist, 'index.html'))) {
  console.error('dist/index.html not found. Run "npm run build" first.')
  process.exit(1)
}

const config = JSON.parse(readFileSync(join(client, 'vercel.json'), 'utf8'))
const matches = (source, path) => new RegExp(`^${source}$`).test(path)
const headersFor = path => Object.fromEntries(config.headers.filter(h => matches(h.source, path)).flatMap(h => h.headers).map(h => [h.key, h.value]))

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json',
}

function resolveFile(pathname) {
  const target = normalize(join(dist, decodeURIComponent(pathname)))
  if (target !== dist && !target.startsWith(dist + sep)) return null
  if (existsSync(target) && statSync(target).isFile()) return target
  // Pages written by scripts/prerender-meta.mjs.
  const page = join(target, 'index.html')
  return existsSync(page) ? page : null
}

createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost')
  const headers = headersFor(pathname)
  // Vercel serves /_vercel/* (Web Analytics) itself. Locally it does not exist, so answer 404
  // rather than letting the SPA rewrite return HTML for a script request.
  if (pathname.startsWith('/_vercel/')) {
    res.writeHead(404, headers)
    return res.end()
  }
  // Files on disk win, everything else rewrites to index.html, like vercel.json does.
  const file = resolveFile(pathname) || (config.rewrites.some(r => matches(r.source, pathname)) ? join(dist, 'index.html') : null)
  if (!file) {
    res.writeHead(404, headers)
    return res.end()
  }
  res.writeHead(200, { ...headers, 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' })
  if (req.method === 'HEAD') return res.end()
  createReadStream(file).pipe(res)
}).listen(port, () => console.log(`listening on http://localhost:${port}`))
