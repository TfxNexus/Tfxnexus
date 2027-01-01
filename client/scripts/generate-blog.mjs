// Builds the devlog from content/posts/*.md:
//   src/data/posts.json       metadata for the list page, sitemap and social images
//   src/data/postBodies.json  rendered HTML per slug, loaded only on /blog/:slug
//   public/rss.xml            RSS 2.0 feed with full content
// Runs before dev and build. Post files need front matter:
//   title, date (YYYY-MM-DD), description (160 characters or fewer), tags: [a, b], draft: true (optional)
// Raw HTML in Markdown is escaped, so posts can only produce the markup below.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { Marked } from 'marked'
import { SITE, SITE_NAME } from '../src/data/siteMeta.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const POSTS_DIR = join(root, 'content/posts')

const escapeHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const safeHref = href => (/^(https?:|mailto:|\/|#)/.test(href) ? href : '#')

const marked = new Marked({
  gfm: true,
  renderer: {
    html: token => escapeHtml(token.text),
    code: ({ text, lang }) =>
      `<pre tabindex="0"><code${lang ? ` class="language-${escapeHtml(lang.split(/\s/)[0])}"` : ''}>${escapeHtml(text)}</code></pre>\n`,
    link(token) {
      const href = safeHref(token.href)
      const external = /^https?:/.test(href)
      const title = token.title ? ` title="${escapeHtml(token.title)}"` : ''
      const rel = external ? ' target="_blank" rel="noopener noreferrer"' : ''
      return `<a href="${escapeHtml(href)}"${title}${rel}>${this.parser.parseInline(token.tokens)}</a>`
    },
  },
})

export function parseFrontMatter(source, file = 'post') {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) throw new Error(`${file}: missing front matter`)
  const meta = {}
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim()) continue
    const m = line.match(/^([A-Za-z]+):\s*(.*)$/)
    if (!m) throw new Error(`${file}: cannot read front matter line "${line}"`)
    const [, key, raw] = m
    meta[key] = raw.startsWith('[') ? raw.slice(1, -1).split(',').map(s => s.trim()).filter(Boolean) : raw.trim()
  }
  return { meta, body: match[2] }
}

function validate(meta, file) {
  for (const key of ['title', 'date', 'description']) {
    if (!meta[key]) throw new Error(`${file}: front matter needs "${key}"`)
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`${file}: date must be YYYY-MM-DD`)
  if (meta.description.length > 160) throw new Error(`${file}: description is ${meta.description.length} characters, keep it to 160`)
}

const rfc822 = date => new Date(`${date}T00:00:00Z`).toUTCString()
const cdata = html => `<![CDATA[${html.replace(/]]>/g, ']]]]><![CDATA[>').replaceAll('href="/', `href="${SITE}/`)}]]>`

export function buildRss(posts, bodies) {
  const items = posts
    .map(p => `    <item>
      <title>${escapeHtml(p.title)}</title>
      <link>${SITE}/blog/${p.slug}</link>
      <guid isPermaLink="true">${SITE}/blog/${p.slug}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <description>${escapeHtml(p.description)}</description>
      <content:encoded>${cdata(bodies[p.slug])}</content:encoded>
    </item>`)
    .join('\n')
  const built = posts.length ? rfc822(posts[0].date) : rfc822('2026-01-01')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${SITE_NAME} devlog</title>
    <link>${SITE}/blog</link>
    <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
    <description>Notes on building web apps, games and a chess engine.</description>
    <language>en</language>
    <lastBuildDate>${built}</lastBuildDate>
${items}
  </channel>
</rss>
`
}

export function buildBlog(dir = POSTS_DIR) {
  const posts = []
  const bodies = {}
  for (const file of readdirSync(dir).filter(f => f.endsWith('.md')).sort()) {
    const { meta, body } = parseFrontMatter(readFileSync(join(dir, file), 'utf8'), file)
    validate(meta, file)
    if (meta.draft === 'true') continue
    const slug = file.replace(/\.md$/, '')
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error(`${file}: file name must be lowercase letters, digits and hyphens`)
    const words = body.split(/\s+/).filter(Boolean).length
    posts.push({
      slug,
      title: meta.title,
      date: meta.date,
      description: meta.description,
      tags: meta.tags || [],
      readingMinutes: Math.max(1, Math.ceil(words / 200)),
    })
    bodies[slug] = marked.parse(body)

    // Optional Vietnamese version with the same file name in vi/.
    const viFile = join(dir, 'vi', file)
    if (existsSync(viFile)) {
      const vi = parseFrontMatter(readFileSync(viFile, 'utf8'), `vi/${file}`)
      validate({ ...vi.meta, date: meta.date }, `vi/${file}`)
      posts.at(-1).vi = { title: vi.meta.title, description: vi.meta.description }
      bodies[`${slug}.vi`] = marked.parse(vi.body)
    }
  }
  posts.sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
  return { posts, bodies, rss: buildRss(posts, bodies) }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { posts, bodies, rss } = buildBlog()
  writeFileSync(join(root, 'src/data/posts.json'), JSON.stringify(posts, null, 2) + '\n')
  writeFileSync(join(root, 'src/data/postBodies.json'), JSON.stringify(bodies, null, 2) + '\n')
  writeFileSync(join(root, 'public/rss.xml'), rss)
  console.log(`blog: ${posts.length} post(s), rss.xml written`)
}
