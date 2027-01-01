import { GitBranch, Star } from 'lucide-react'
import { useFetch } from '../hooks/useFetch'
import { API_BASE } from '../lib/apiBase'
import { githubFallback } from '../lib/githubFallback'
import projects from '../data/projects.json'
import { localizeProject } from '../lib/localize'
import { useLanguage } from '../i18n/context'

const formatDate = (iso, lang) => new Date(iso).toLocaleDateString(lang, { month: 'short', day: 'numeric', year: 'numeric' })

function WeeklyPushes({ weeks, total }) {
  const { t } = useLanguage()
  const max = Math.max(...weeks, 1)
  return (
    <figure className="border rounded-3xl p-6" style={{ background: 'var(--bg-raised)', borderColor: 'var(--border-hairline)' }}>
      <div
        role="img"
        aria-label={t('github.chart', { list: weeks.join(', '), n: total })}
        className="flex items-end gap-1.5 h-20"
      >
        {weeks.map((count, i) => (
          <div
            key={i}
            className="flex-1"
            style={{
              height: `${Math.max((count / max) * 100, 4)}%`,
              background: 'var(--accent-dev)',
              opacity: count === 0 ? 0.2 : 1,
            }}
          />
        ))}
      </div>
      <figcaption className="font-mono-label text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
        {t('github.caption', { n: total })}
      </figcaption>
    </figure>
  )
}

// GitHub only has the English text, so Vietnamese comes from the matching project.
const describe = (repo, lang) => {
  const project = lang === 'vi' && projects.find(p => p.repoUrl === repo.url)
  return project ? localizeProject(project, lang).description : repo.description
}

export function GithubActivity() {
  const { t, lang } = useLanguage()
  const { data, loading } = useFetch(`${API_BASE}/api/github`, { timeoutMs: 8000 })
  const view = data?.repos ? data : githubFallback()
  const live = view.source === 'live'
  const status = loading ? t('github.updating') : live ? (view.stale ? t('github.stale') : t('github.live')) : t('github.snapshot')

  return (
    <section aria-labelledby="github-heading">
      <div className="flex items-center gap-3 mb-5">
        <GitBranch size={18} strokeWidth={1.75} style={{ color: 'var(--accent-dev)' }} />
        <h2 id="github-heading" className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>{t('github.title')}</h2>
        <div className="flex-1 h-px" style={{ background: 'var(--border-hairline)' }} />
        <span className="font-mono-label text-xs" style={{ color: 'var(--text-muted)' }}>{status}</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {view.activity.total > 0 && (
          <div className="lg:col-span-1">
            <WeeklyPushes weeks={view.activity.weeks} total={view.activity.total} />
          </div>
        )}
        <ul className={`grid gap-4 sm:grid-cols-2 ${view.activity.total > 0 ? 'lg:col-span-2' : 'lg:col-span-3 lg:grid-cols-3'}`}>
          {view.repos.map(repo => (
            <li key={repo.url} className="border rounded-3xl p-6 flex flex-col gap-2" style={{ background: 'var(--bg-raised)', borderColor: 'var(--border-hairline)' }}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold"
                style={{ color: 'var(--accent-dev)' }}
              >
                {repo.name} ↗
              </a>
              {repo.description && (
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{describe(repo, lang)}</p>
              )}
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-label text-xs mt-auto" style={{ color: 'var(--text-muted)' }}>
                {repo.language && <span>{repo.language}</span>}
                {repo.stars > 0 && (
                  <span className="inline-flex items-center gap-1"><Star size={12} strokeWidth={1.75} aria-hidden="true" /> {repo.stars}<span className="sr-only"> {t('github.stars')}</span></span>
                )}
                {repo.pushedAt && <span>{t('github.pushed', { date: formatDate(repo.pushedAt, lang) })}</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-4">
        <a href={view.profileUrl} target="_blank" rel="noopener noreferrer" className="font-mono-label text-xs underline underline-offset-4" style={{ color: 'var(--accent-dev)' }}>
          {t('github.more')}
        </a>
      </p>
    </section>
  )
}
