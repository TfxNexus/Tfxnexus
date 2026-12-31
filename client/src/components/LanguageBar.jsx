import { useState } from 'react'
import data from '../data/languages.json'
import { languageShares, percent } from '../lib/charts'
import { useLanguage } from '../i18n/context'
import './graphs.css'

const COLORS = { JavaScript: '#E8B931', GDScript: '#3B82C4', Python: '#22A06B', CSS: '#8B5CF6', HTML: '#E4572E', GDShader: '#EC4899' }
const size = bytes => (bytes >= 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} kB`)

export function LanguageBar() {
  const { t } = useLanguage()
  const [repo, setRepo] = useState('')
  const shares = languageShares(repo ? [data.repos[repo]] : Object.values(data.repos))
  return (
    <section className="gr" aria-labelledby="langs-heading">
      <h2 id="langs-heading">{t('langs.title')}</h2>
      <div className="gr-card">
        <p className="gr-note">{t('langs.source', { date: data.updated })}</p>
        <div className="gr-tabs" role="group" aria-label={t('langs.repo')}>
          {['', ...Object.keys(data.repos)].map(name => <button key={name} type="button" aria-pressed={name === repo} onClick={() => setRepo(name)}>{name || t('graph.all')}</button>)}
        </div>
        <div className="gr-bar gr-tall" aria-hidden="true">
          {shares.map(l => <span key={l.name} style={{ flexGrow: l.share, background: COLORS[l.name] ?? 'var(--text-muted)' }} />)}
        </div>
        <table className="gr-plain">
          <thead><tr><th scope="col">{t('langs.lang')}</th><th scope="col">{t('langs.share')}</th><th scope="col">{t('langs.size')}</th></tr></thead>
          <tbody>
            {shares.map(l => (
              <tr key={l.name}><th scope="row"><i className="gr-dot" style={{ background: COLORS[l.name] ?? 'var(--text-muted)' }} aria-hidden="true" />{l.name}</th><td><b>{percent(l.share)}</b></td><td>{size(l.bytes)}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
