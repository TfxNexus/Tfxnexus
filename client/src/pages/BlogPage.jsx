import { Link, useSearchParams } from 'react-router-dom'
import { Rss } from 'lucide-react'
import { AnimatedPage } from '../components/AnimatedPage'
import posts from '../data/posts.json'
import { formatPostDate } from '../lib/formatPostDate'
import { useLanguage } from '../i18n/context'

export function BlogPage() {
  const { t, lang } = useLanguage()
  // The tag lives in the address, so a filtered list can be shared.
  const [params, setParams] = useSearchParams()
  const tag = params.get('tag') ?? ''
  const tags = [...new Set(posts.flatMap(p => p.tags))].sort()
  const shown = posts.filter(p => !tag || p.tags.includes(tag))
  const choose = name => setParams(name ? { tag: name } : {}, { replace: true })
  const chip = active => ({ borderColor: 'var(--border-hairline-strong)', background: active ? 'var(--accent-dev)' : 'transparent', color: active ? 'var(--on-accent)' : 'var(--accent-dev)' })

  return (
    <AnimatedPage>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <div>
          <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{t('blog.label')}</p>
          <h1 className="page-title mb-4" style={{ color: 'var(--text-primary)' }}>{t('blog.title')}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{t('blog.intro')}</p>
          <a href="/rss.xml" className="inline-flex items-center gap-1.5 font-mono-label text-xs mt-4 underline underline-offset-4" style={{ color: 'var(--accent-dev)' }}>
            <Rss size={13} strokeWidth={1.75} aria-hidden="true" /> {t('blog.rss')}
          </a>
        </div>

        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label={t('blog.tags')}>
            {['', ...tags].map(name => (
              <button key={name} type="button" aria-pressed={tag === name} onClick={() => choose(name)} className="px-3 py-1 text-xs border rounded-full" style={chip(tag === name)}>
                {name || t('graph.all')} ({name ? posts.filter(p => p.tags.includes(name)).length : posts.length})
              </button>
            ))}
          </div>
        )}

        {shown.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>{t('blog.empty')}</p>
        ) : (
          <ul className="space-y-6">
            {shown.map(post => (
              <li key={post.slug} className="relative border rounded-3xl p-6 sm:p-8 transition-colors hover:!border-[var(--accent-dev)]" style={{ background: 'var(--bg-raised)', borderColor: 'var(--border-hairline)' }}>
                <p className="font-mono-label text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
                  <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time> · {t('blog.read', { n: post.readingMinutes })}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight mb-3">
                  <Link to={`/blog/${post.slug}`} className="after:absolute after:inset-0" style={{ color: 'var(--text-primary)' }}>{(lang === 'vi' && post.vi?.title) || post.title}</Link>
                </h2>
                <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>{(lang === 'vi' && post.vi?.description) || post.description}</p>
                {post.tags.length > 0 && (
                  <ul className="relative z-10 flex flex-wrap gap-1.5 w-fit" aria-label={t('blog.tags')}>
                    {post.tags.map(name => (
                      <li key={name}>
                        <button type="button" onClick={() => choose(name)} className="px-2 py-0.5 font-mono-label text-xs border rounded-full" style={chip(tag === name)}>{name}</button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </AnimatedPage>
  )
}
