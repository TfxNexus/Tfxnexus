import { readFileSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { buildBlog, parseFrontMatter } from '../../scripts/generate-blog.mjs'

const read = rel => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), 'utf8')
const tmpPosts = files => {
  const dir = mkdtempSync(join(tmpdir(), 'posts-'))
  for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), body)
  return dir
}
const post = (extra = '') => `---\ntitle: T\ndate: 2026-01-02\ndescription: D\ntags: [a, b]\n${extra}---\nBody text.\n`

describe('devlog build', () => {
  it('keeps the committed posts, bodies and feed in step with content/posts', () => {
    const { posts, bodies, rss } = buildBlog()
    expect(JSON.parse(read('./posts.json')), 'run npm run generate:blog').toEqual(posts)
    expect(JSON.parse(read('./postBodies.json'))).toEqual(bodies)
    expect(read('../../public/rss.xml')).toBe(rss)
  })

  it('has one feed item per post, newest first', () => {
    const { posts, rss } = buildBlog()
    expect((rss.match(/<item>/g) || []).length).toBe(posts.length)
    const dates = posts.map(p => p.date)
    expect(dates).toEqual([...dates].sort().reverse())
  })

  it('parses front matter lists and rejects bad files', () => {
    expect(parseFrontMatter(post()).meta.tags).toEqual(['a', 'b'])
    expect(() => parseFrontMatter('no front matter')).toThrow(/front matter/)
    expect(() => buildBlog(tmpPosts({ 'a.md': '---\ntitle: T\n---\nx' }))).toThrow(/needs "date"/)
    expect(() => buildBlog(tmpPosts({ 'a.md': post().replace('date: 2026-01-02', 'date: Jan 2') }))).toThrow(/YYYY-MM-DD/)
    expect(() => buildBlog(tmpPosts({ 'a.md': post().replace('description: D', `description: ${'x'.repeat(161)}`) }))).toThrow(/160/)
  })

  it('skips drafts', () => {
    const { posts } = buildBlog(tmpPosts({ 'a.md': post('draft: true\n'), 'b.md': post() }))
    expect(posts.map(p => p.slug)).toEqual(['b'])
  })

  it('escapes raw HTML and unsafe links in posts', () => {
    const md = post() + '\n<script>alert(1)</script>\n\n[bad](javascript:alert(1)) and [ok](https://example.com)\n'
    const { bodies } = buildBlog(tmpPosts({ 'a.md': md }))
    expect(bodies.a).not.toContain('<script>')
    expect(bodies.a).toContain('&lt;script&gt;')
    expect(bodies.a).not.toContain('javascript:')
    expect(bodies.a).toContain('rel="noopener noreferrer"')
  })
})
