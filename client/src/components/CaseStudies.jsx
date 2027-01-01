import { Fragment } from 'react'
import { Link } from 'react-router-dom'
import { trackEvent } from '../lib/track'
import { TiltCard } from './TiltCard'
import { caseStudies } from '../data/caseStudies'
import { localizeStudy } from '../lib/localize'
import { useLanguage } from '../i18n/context'

export function CaseStudies({ active }) {
  const { t, lang } = useLanguage()
  return (
    <div className="space-y-4" style={{ perspective: 1200 }}>
      {caseStudies.map(original => {
        const study = localizeStudy(original, lang)
        const match = active && study.tech.includes(active)
        const dim = active && !match
        return (
          <TiltCard
            key={study.id}
            max={4}
            className="border rounded-3xl overflow-hidden transition-all duration-200"
            style={{
              background: 'var(--bg-raised)',
              borderColor: match ? 'var(--accent-dev)' : 'var(--border-hairline)',
              opacity: dim ? 0.45 : 1,
            }}
          >
            {study.image && (
              <div className="relative h-44 sm:h-60 overflow-hidden">
                <img src={study.image} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, var(--bg-raised), transparent 60%)' }} />
              </div>
            )}
            <div className="p-6 pt-4">
            <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
              <h3 className="text-2xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>{study.title}</h3>
              <span className="font-mono-label text-xs px-3 py-1 border rounded-full" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-hairline-strong)' }}>
                {study.context}
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>{study.summary}</p>
            {study.flow && (
              <div className="flex flex-wrap items-center gap-1.5 mb-4" aria-label={t('case.stages')}>
                {study.flow.map((step, i) => (
                  <Fragment key={step}>
                    {i > 0 && <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>→</span>}
                    <span className="px-3 py-1 text-xs border rounded-full" style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-primary)', background: 'var(--bg)' }}>{step}</span>
                  </Fragment>
                ))}
              </div>
            )}
            <ul className="text-sm space-y-1 mb-4 list-disc pl-5" style={{ color: 'var(--text-secondary)' }}>
              {study.highlights.map(h => <li key={h}>{h}</li>)}
            </ul>
            <div className="flex flex-wrap gap-4 mb-4">
              <Link to={`/projects/${study.id}`} onClick={() => trackEvent('case_study_open', { id: study.id })} className="font-mono-label text-xs underline underline-offset-4" style={{ color: 'var(--accent-dev)' }}>
                {t('case.read')}
              </Link>
              {study.links?.map(l => {
                const style = { color: 'var(--accent-dev)' }
                const cls = 'font-mono-label text-xs underline underline-offset-4'
                return l.internal
                  ? <Link key={l.href} to={l.href} className={cls} style={style}>{l.label} →</Link>
                  : <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={cls} style={style}>{l.label} ↗</a>
              })}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {study.tech.map(t => (
                <span
                  key={t}
                  className="px-2 py-0.5 font-mono-label text-xs border rounded-full"
                  style={{
                    color: t === active ? 'var(--on-accent)' : 'var(--accent-dev)',
                    background: t === active ? 'var(--accent-dev)' : 'transparent',
                    borderColor: 'var(--accent-dev-dim)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            </div>
          </TiltCard>
        )
      })}
    </div>
  )
}
