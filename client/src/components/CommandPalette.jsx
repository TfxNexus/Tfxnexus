import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useLanguage } from '../i18n/context'
import posts from '../data/posts.json'
import { caseStudies } from '../data/caseStudies'
import { studiesVi } from '../data/content.vi'

const ITEMS = [
  { key: 'palette.home', kw: 'home', to: '/' },
  { key: 'palette.about', kw: 'about', to: '/about' },
  { key: 'palette.projects', kw: 'projects', to: '/projects' },
  { key: 'palette.resume', kw: 'resume cv', to: '/resume' },
  { key: 'palette.history', kw: 'history', to: '/history' },
  { key: 'nav.games', kw: 'games', to: '/games' },
  { key: 'palette.download', kw: 'download resume cv pdf', href: '/resume.pdf', download: true },
  { key: 'palette.github', kw: 'github', href: 'https://github.com/TfxNexus' },
  { key: 'palette.osu', kw: 'osu', href: 'https://osu.ppy.sh/users/Tfx%20Nexus' },
  { key: 'palette.youtube', kw: 'youtube', href: 'https://www.youtube.com/@TfxNexusOsu' },
]

// Every project page and devlog post can be found by its title.
const CONTENT = [
  ...caseStudies.map(c => ({ key: `project-${c.id}`, title: c.title, vi: studiesVi[c.id]?.title, type: 'palette.type.project', kw: 'project', to: `/projects/${c.id}` })),
  ...posts.map(p => ({ key: `post-${p.slug}`, title: p.title, vi: p.vi?.title, type: 'palette.type.post', kw: 'post devlog blog', to: `/blog/${p.slug}` })),
]

export function CommandPalette() {
  const { t, lang } = useLanguage()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const navigate = useNavigate()

  const results = useMemo(
    () => [...ITEMS, ...CONTENT].filter(i => `${i.title ?? t(i.key)} ${i.vi ?? ''} ${i.kw}`.toLowerCase().includes(query.toLowerCase())),
    [query, t]
  )

  useEffect(() => {
    const onKey = e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen(o => !o)
        setQuery(''); setIndex(0)
      } else if (e.key === 'Escape') setOpen(false)
    }
    const onOpen = () => { setQuery(''); setIndex(0); setOpen(true) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-palette', onOpen)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-palette', onOpen)
    }
  }, [])

  useEffect(() => {
    document.querySelector('[role="option"][aria-selected="true"]')?.scrollIntoView?.({ block: 'nearest' })
  }, [index])

  const run = item => {
    if (!item) return
    setOpen(false)
    if (item.to) navigate(item.to)
    else if (item.download) {
      const a = document.createElement('a')
      a.href = item.href; a.download = 'Johnny_Tran_Resume.pdf'; a.click()
    } else window.open(item.href, '_blank', 'noopener,noreferrer')
  }

  const onInputKey = e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIndex(i => Math.min(i + 1, results.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIndex(i => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter') run(results[index])
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[90] flex items-start justify-center pt-[18vh] px-4"
      style={{ background: 'rgba(5,5,8,0.6)', backdropFilter: 'blur(6px)' }}
      onMouseDown={e => { if (e.target === e.currentTarget) setOpen(false) }}
    >
      <div
        role="dialog" aria-modal="true" aria-label={t('palette.label')}
        className="w-full max-w-lg border rounded-2xl overflow-hidden"
        style={{ background: 'var(--bg-raised)', borderColor: 'var(--border-hairline-strong)' }}
      >
        <div className="flex items-center gap-2 px-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <Search size={15} style={{ color: 'var(--text-muted)' }} />
          <input
            autoFocus
            value={query}
            onChange={e => { setQuery(e.target.value); setIndex(0) }}
            onKeyDown={onInputKey}
            placeholder={t('palette.placeholder')}
            aria-label={t('palette.search')}
            className="flex-1 py-3.5 text-sm bg-transparent"
            style={{ color: 'var(--text-primary)', outline: 'none' }}
          />
        </div>
        <ul role="listbox" className="p-2 max-h-80 overflow-auto" style={{ scrollbarWidth: 'thin', scrollbarColor: 'var(--border-hairline-strong) transparent' }}>
          {results.length === 0 && (
            <li className="px-4 py-3 text-sm" style={{ color: 'var(--text-muted)' }}>{t('palette.empty')}</li>
          )}
          {results.map((item, i) => (
            <li
              key={item.key}
              role="option"
              aria-selected={i === index}
              onMouseEnter={() => setIndex(i)}
              onClick={() => run(item)}
              className="flex justify-between gap-4 rounded-lg px-3 py-2.5 text-sm cursor-pointer"
              style={{
                color: i === index ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: i === index ? 'var(--accent-dev-dim)' : 'transparent',
              }}
            >
              <span>{(lang === 'vi' && item.vi) || item.title || t(item.key)}</span>
              {item.type && <span className="text-xs flex-shrink-0" style={{ color: 'var(--text-muted)' }}>{t(item.type)}</span>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
