import { Fragment } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { AnimatedPage } from '../components/AnimatedPage'
import { IslandLab } from '../components/IslandLab'
import { LevelGrid } from '../components/LevelGrid'
import { PerftLab } from '../components/PerftLab'
import { SkillTag } from '../components/SkillTag'
import { getCaseStudy } from '../data/caseStudies'
import repoInfo from '../data/repo-info.json'
import { NotFoundPage } from './NotFoundPage'
import { localizeStudy } from '../lib/localize'
import { useLanguage } from '../i18n/context'

function Section({ label, children }) {
  return (
    <section>
      <div className="flex items-center gap-4 mb-5">
        <h2 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>{label}</h2>
      </div>
      {children}
    </section>
  )
}

const linkClass = 'font-mono-label text-xs underline underline-offset-4'
const linkStyle = { color: 'var(--accent-dev)' }

export function ProjectDetailPage() {
  const { t, lang } = useLanguage()
  const { id } = useParams()
  const found = getCaseStudy(id)
  if (!found) return <NotFoundPage />
  const study = localizeStudy(found, lang)
  const info = study.links?.map(l => repoInfo[l.href]).find(Boolean)

  return (
    <AnimatedPage>
      <article className="max-w-6xl mx-auto sm:px-6 py-12 space-y-14 [&>section]:max-w-3xl">
        <header className="max-w-4xl">
          <Link to="/projects" className="inline-flex items-center gap-1.5 font-mono-label text-xs mb-8" style={{ color: 'var(--text-muted)' }}>
            <ArrowLeft size={13} strokeWidth={1.75} /> {t('detail.back')}
          </Link>
          <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{study.context}</p>
          <h1 className="page-title mb-4" style={{ color: 'var(--text-primary)' }}>{study.title}</h1>
          <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{study.summary}</p>
          {info && (
            <p className="font-mono-label text-xs mt-4" style={{ color: 'var(--text-muted)' }}>
              {info.release && `${t('detail.release')}: ${info.release} · `}{t('detail.updated')}: {info.updated}
            </p>
          )}
        </header>

        {study.image && (
          <img
            src={study.image}
            alt={study.screenshots?.find(s => s.src === study.image)?.alt ?? ''}
            decoding="async"
            className="w-full aspect-[16/9] lg:aspect-[21/9] object-cover rounded-3xl border"
            style={{ borderColor: 'var(--border-hairline-strong)' }}
          />
        )}

        {study.demo && (
          <figure className="max-w-4xl">
            <video src={study.demo.src} poster={study.demo.poster} controls loop muted playsInline preload="none" aria-label={t('detail.demo', { name: study.demo.version })}
              className="w-full aspect-video rounded-3xl border" style={{ borderColor: 'var(--border-hairline-strong)' }} />
            <figcaption className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>{t('detail.demoNote', { name: study.demo.version })}</figcaption>
          </figure>
        )}

        {study.problem && (
          <Section label={t('detail.problem')}>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{study.problem}</p>
          </Section>
        )}

        {study.solution && (
          <Section label={t('detail.solution')}>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{study.solution}</p>
          </Section>
        )}

        {study.flow && (
          <Section label={t('detail.flow')}>
            <ol className="flex flex-wrap items-center gap-1.5" aria-label={t('case.stages')}>
              {study.flow.map((step, i) => (
                <Fragment key={step}>
                  {i > 0 && <li aria-hidden="true" style={{ color: 'var(--text-muted)' }}>→</li>}
                  <li className="px-2.5 py-1 text-xs border" style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-primary)', background: 'var(--bg-raised)' }}>{step}</li>
                </Fragment>
              ))}
            </ol>
          </Section>
        )}

        <Section label={t('detail.did')}>
          <ul className="space-y-2 list-disc pl-5" style={{ color: 'var(--text-secondary)' }}>
            {study.highlights.map(h => <li key={h}>{h}</li>)}
          </ul>
        </Section>

        {study.screenshots?.length > 0 && (
          <Section label={t('detail.screenshots')}>
            <div className="grid gap-6 sm:grid-cols-2">
              {study.screenshots.map(shot => (
                <figure key={shot.src}>
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full border"
                    style={{ borderColor: 'var(--border-hairline-strong)' }}
                  />
                  {shot.caption && (
                    <figcaption className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>{shot.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </Section>
        )}

        {[['learned', study.learned], ['change', study.change]].map(([key, text]) => text && (
          <Section key={key} label={t(`detail.${key}`)}>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{text}</p>
          </Section>
        ))}

        {id === 'wildlands' && (
          <Section label={t('island.title')}><IslandLab /></Section>
        )}

        {id === 'knightfall-chess' && (
          <>
            <Section label={t('levels.title')}><LevelGrid /></Section>
            <Section label={t('perft.title')}><PerftLab /></Section>
          </>
        )}

        <Section label={t('detail.tech')}>
          <div className="flex flex-wrap gap-1.5">
            {study.tech.map(t => <SkillTag key={t} skill={t} />)}
          </div>
        </Section>

        {study.links?.length > 0 && (
          <Section label={t('detail.links')}>
            <div className="flex flex-wrap gap-5">
              {study.links.map(l => (l.internal
                ? <Link key={l.href} to={l.href} className={linkClass} style={linkStyle}>{l.label} →</Link>
                : <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass} style={linkStyle}>{l.label} ↗</a>
              ))}
            </div>
          </Section>
        )}
      </article>
    </AnimatedPage>
  )
}
