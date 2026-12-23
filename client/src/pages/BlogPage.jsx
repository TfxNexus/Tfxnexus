import { Link } from 'react-router-dom'
import { Rss } from 'lucide-react'
import { AnimatedPage } from '../components/AnimatedPage'
import posts from '../data/posts.json'
import { formatPostDate } from '../lib/formatPostDate'
import { useLanguage } from '../i18n/context'

export function BlogPage() {
  const { t, lang } = useLanguage()
  return (
    <AnimatedPage>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-10">
        <div>
          <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{t('blog.label')}</p>
          <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{t('blog.title')}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{t('blog.intro')}</p>
          <a href="/rss.xml" className="inline-flex items-center gap-1.5 font-mono-label text-xs mt-4 underline underline-offset-4" style={{ color: 'var(--accent-dev)' }}>
            <Rss size={13} strokeWidth={1.75} aria-hidden="true" /> {t('blog.rss')}
          </a>
        </div>

        {posts.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)' }}>{t('blog.empty')}</p>
        ) : (
          <ul className="space-y-6">
            {posts.map(post => (
              <li key={post.slug} className="relative border p-5 transition-colors hover:!border-[var(--accent-dev)]" style={{ background: 'var(--bg-raised)', borderColor: 'var(--border-hairline)' }}>
                <p className="font-mono-label text-xs mb-1" style={{ color: 'var(--text-muted)' }}>
                  <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time> · {t('blog.read', { n: post.readingMinutes })}
                </p>
                <h2 className="text-xl font-bold mb-2">
                  <Link to={`/blog/${post.slug}`} className="after:absolute after:inset-0" style={{ color: 'var(--text-primary)' }}>{post.title}</Link>
                </h2>
                <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>{post.description}</p>
                {post.tags.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5" aria-label={t('blog.tags')}>
                    {post.tags.map(tag => (
                      <li key={tag} className="px-2 py-0.5 font-mono-label text-xs border rounded-sm" style={{ color: 'var(--accent-dev)', borderColor: 'var(--accent-dev-dim)' }}>{tag}</li>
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
