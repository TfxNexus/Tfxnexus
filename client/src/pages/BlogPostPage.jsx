import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { AnimatedPage } from '../components/AnimatedPage'
import { LoadingSpinner } from '../components/LoadingSpinner'
import posts from '../data/posts.json'
import { formatPostDate } from '../lib/formatPostDate'
import { NotFoundPage } from './NotFoundPage'
import { useLanguage } from '../i18n/context'

export function BlogPostPage() {
  const { t, lang } = useLanguage()
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)
  const [loaded, setLoaded] = useState({ slug: null, html: '' })

  useEffect(() => {
    if (!post) return undefined
    let cancelled = false
    // Post bodies live in their own chunk so the list page and the rest of the site stay small.
    import('../data/postBodies.json').then(mod => {
      if (!cancelled) setLoaded({ slug: post.slug, html: mod.default[post.slug] || '', vi: mod.default[`${post.slug}.vi`] })
    })
    return () => { cancelled = true }
  }, [post])

  const vi = lang === 'vi' ? post?.vi : null
  if (!post) return <NotFoundPage />
  if (loaded.slug !== post.slug) return <div className="min-h-screen"><LoadingSpinner /></div>

  return (
    <AnimatedPage>
      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <header className="mb-10">
          <Link to="/blog" className="inline-flex items-center gap-1.5 font-mono-label text-xs mb-8" style={{ color: 'var(--text-muted)' }}>
            <ArrowLeft size={13} strokeWidth={1.75} /> {t('blog.back')}
          </Link>
          <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>
            <time dateTime={post.date}>{formatPostDate(post.date, lang)}</time> · {t('blog.read', { n: post.readingMinutes })}
          </p>
          <h1 className="text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>{vi?.title ?? post.title}</h1>
        </header>
        <div className="post-body" dangerouslySetInnerHTML={{ __html: (vi && loaded.vi) || loaded.html }} />
      </article>
    </AnimatedPage>
  )
}
