import { useState } from 'react'
import projects from '../data/projects.json'
import { skillLinks } from '../lib/charts'
import { localizeProject } from '../lib/localize'
import { useLanguage } from '../i18n/context'
import './graphs.css'

const map = skillLinks(projects.filter(p => p.category === 'Projects'))
const ROW = 34
const height = Math.max(map.projects.length, map.skills.length) * ROW
// Both columns fill the same height, so the shorter one is spread out.
const middle = (i, count) => ((i + 0.5) * height) / count
const COLORS = ['#EC4899', '#5A72EA', '#22A06B', '#E8892E', '#8B5CF6', '#0891B2']

export function SkillMap() {
  const { t, lang } = useLanguage()
  const titled = map.projects.map(p => ({ ...p, name: localizeProject({ id: p.id, title: p.name }, lang).title }))
  const [pinned, setPinned] = useState(null)
  const [hover, setHover] = useState(null)
  const active = hover ?? pinned
  const lit = (project, skill) => !active || active === project || active === skill
  const column = (items, other) => items.map(({ key, label, links }) => (
    <button
      key={key} type="button" aria-pressed={pinned === key}
      aria-label={t('skillmap.links', { name: label, list: links.map(l => l[1]).join(', ') })}
      className={!active || active === key || links.some(l => l[0] === active) ? '' : 'dim'}
      onClick={() => setPinned(p => (p === key ? null : key))}
      onPointerEnter={e => e.pointerType === 'mouse' && setHover(key)} onPointerLeave={() => setHover(null)}
      data-side={other}
    >{label}</button>
  ))
  const nameOf = Object.fromEntries(titled.map(p => [p.id, p.name]))

  return (
    <section className="gr" aria-labelledby="skillmap-heading">
      <h2 id="skillmap-heading">{t('skillmap.title')}</h2>
      <div className="gr-card">
        <p className="gr-note">{t('skillmap.intro')}</p>
        <div className="gr-map" style={{ height }}>
          <div role="group" aria-label={t('skillmap.projects')}>
            {column(titled.map(p => ({ key: p.id, label: p.name, links: p.skills.map(s => [`skill:${s}`, s]) })), 'left')}
          </div>
          <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" aria-hidden="true">
            {map.projects.flatMap((p, i) => p.skills.map(s => {
              const y1 = middle(i, map.projects.length)
              const y2 = middle(map.skills.findIndex(x => x.name === s), map.skills.length)
              return <path key={p.id + s} d={`M0 ${y1}C50 ${y1} 50 ${y2} 100 ${y2}`} stroke={COLORS[i % COLORS.length]} opacity={lit(p.id, `skill:${s}`) ? (active ? 1 : 0.6) : 0.08} />
            }))}
          </svg>
          <div role="group" aria-label={t('skillmap.skills')}>
            {column(map.skills.map(s => ({ key: `skill:${s.name}`, label: s.name, links: s.ids.map(id => [id, nameOf[id]]) })), 'right')}
          </div>
        </div>
      </div>
    </section>
  )
}
