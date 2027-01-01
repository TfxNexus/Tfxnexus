import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Gamepad2, Target, Code2, Search } from 'lucide-react'
import projects from '../data/projects.json'
import { GithubActivity } from '../components/GithubActivity'
import { LanguageBar } from '../components/LanguageBar'
import { SkillMap } from '../components/SkillMap'
import { AnimatedPage } from '../components/AnimatedPage'
import { GameCard } from '../components/GameCard'
import { ProjectCard } from '../components/ProjectCard'
import { localizeProject } from '../lib/localize'
import { useLanguage } from '../i18n/context'

const CATEGORY_ORDER = ['Projects', 'Games', 'Hobbies']
const CATEGORY_ICONS = {
  Games: Gamepad2,
  Hobbies: Target,
  Projects: Code2,
}
const SUBCATEGORIES = {
  Games: ['All', 'Rhythm', 'Shooter', 'Minecraft', 'RPG', 'Strategy'],
  Hobbies: ['All'],
  Projects: ['All'],
}
const PAGE_SIZE = 12

function groupByCategory(projects) {
  return CATEGORY_ORDER.reduce((acc, cat) => {
    const items = projects.filter(p => p.category === cat)
    if (items.length > 0) acc[cat] = items
    return acc
  }, {})
}

export function ProjectsPage({ categories = ['Projects'], ns = 'projects' }) {
  const { t, lang } = useLanguage()
  const [activeFilter, setActiveFilter] = useState({})
  const [visibleCount, setVisibleCount] = useState({})
  const [searchQuery, setSearchQuery] = useState({})


  const [tech, setTech] = useState('')
  const inPage = projects.filter(p => categories.includes(p.category)).map(p => localizeProject(p, lang))
  // Only technologies shared by two or more projects, so the filter stays short.
  const allTech = inPage.flatMap(p => p.techStack ?? [])
  const techs = [...new Set(allTech.filter((name, i) => allTech.indexOf(name) !== i))].sort()
  const grouped = groupByCategory(inPage.filter(p => !tech || p.techStack?.includes(tech)))

  return (
    <AnimatedPage>
      <div className="max-w-[84rem] mx-auto sm:px-6 py-16 space-y-20">
        <div>
          <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{t(`${ns}.label`)}</p>
          <h1 className="page-title mb-4" style={{ color: 'var(--text-primary)' }}>{t(`${ns}.title`)}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{t(`${ns}.intro`)}</p>
          {techs.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-6" role="group" aria-label={t('detail.tech')}>
              {['', ...techs].map(name => (
                <button key={name} type="button" aria-pressed={tech === name} onClick={() => setTech(name)} className="px-4 py-2 text-sm font-semibold border rounded-full"
                  style={{ borderColor: 'var(--border-hairline-strong)', background: tech === name ? 'var(--accent-dev)' : 'transparent', color: tech === name ? 'var(--on-accent)' : 'var(--text-secondary)' }}>
                  {name || t('graph.all')}
                </button>
              ))}
            </div>
          )}
        </div>

        {Object.entries(grouped).map(([category, items]) => {
          const subs = SUBCATEGORIES[category] || ['All']
          const filter = activeFilter[category] || 'All'
          const query = (searchQuery[category] || '').toLowerCase()
          const filtered = (filter === 'All' ? items : items.filter(p => p.subcategory === filter))
            .filter(p => !query || p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query))
          const shown = visibleCount[category] ?? PAGE_SIZE
          const visible = filtered.slice(0, shown)
          const hasMore = filtered.length > shown
          const CategoryIcon = CATEGORY_ICONS[category]
          const isGameRegister = category === 'Games' || category === 'Hobbies'

          return (
            <section key={category}>
              {/* Section header */}
              <div className="flex items-center gap-3 mb-5">
                <CategoryIcon
                  size={18}
                  strokeWidth={1.75}
                  style={{ color: isGameRegister ? 'var(--accent-game)' : 'var(--accent-dev)' }}
                />
                <h2 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>{t(`projects.cat.${category}`)}</h2>
                <div className="flex-1 h-px" style={{ background: 'var(--border-hairline)' }} />
                <span className="font-mono-label text-xs" style={{ color: 'var(--text-muted)' }}>{t('projects.items', { n: filtered.length })}</span>
              </div>

              {/* Subcategory filter tabs + search */}
              {subs.length > 1 && (
                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {subs.map(sub => {
                    const isActive = filter === sub
                    return (
                      <button
                        key={sub}
                        onClick={() => {
                          setActiveFilter(prev => ({ ...prev, [category]: sub }))
                          setVisibleCount(prev => ({ ...prev, [category]: PAGE_SIZE }))
                        }}
                        className="px-3 py-1.5 font-mono-label text-xs border transition-colors duration-150"
                        style={{
                          background: isActive ? 'var(--accent-game)' : 'transparent',
                          color: isActive ? 'var(--on-accent)' : 'var(--text-muted)',
                          borderColor: isActive ? 'var(--accent-game)' : 'var(--border-hairline-strong)',
                        }}
                      >
                        {t(`projects.sub.${sub}`)}
                      </button>
                    )
                  })}
                  <div className="ml-auto relative">
                    <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                    <input
                      type="text"
                      placeholder={t('projects.search')}
                      value={searchQuery[category] || ''}
                      onChange={e => setSearchQuery(prev => ({ ...prev, [category]: e.target.value }))}
                      className="pl-7 pr-3 py-1.5 font-mono-label text-xs border w-32"
                      style={{ background: 'var(--bg-raised)', borderColor: 'var(--border-hairline-strong)', color: 'var(--text-secondary)' }}
                    />
                  </div>
                </div>
              )}

              {/* Cards grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <AnimatePresence mode="popLayout">
                  {visible.map((project, index) =>
                    isGameRegister ? (
                      <GameCard key={project.id} project={project} index={index} />
                    ) : (
                      <ProjectCard key={project.id} project={project} index={index} category={category} wide={!tech && (index === 0 || index === 3)} />
                    )
                  )}
                </AnimatePresence>
              </div>

              {/* Load more */}
              {hasMore && (
                <div className="mt-6 text-center">
                  <button
                    onClick={() => setVisibleCount(prev => ({ ...prev, [category]: (prev[category] ?? PAGE_SIZE) + PAGE_SIZE }))}
                    className="px-6 py-2.5 border font-mono-label text-xs transition-all"
                    style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-secondary)', background: 'var(--bg-raised)' }}
                  >
                    {t('projects.loadMore', { n: filtered.length - shown })}
                  </button>
                </div>
              )}
            </section>
          )
        })}

        {ns === 'projects' && <><SkillMap /><LanguageBar /><GithubActivity /></>}
      </div>
    </AnimatedPage>
  )
}