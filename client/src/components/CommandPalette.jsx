import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'

const ITEMS = [
  { label: 'Go to Home', to: '/' },
  { label: 'Go to About', to: '/about' },
  { label: 'Go to Projects', to: '/projects' },
  { label: 'Go to Resume', to: '/resume' },
  { label: 'Go to History', to: '/history' },
  { label: 'Play chess', to: '/chess' },
  { label: 'Download resume (PDF)', href: '/resume.pdf', download: true },
  { label: 'Open GitHub', href: 'https://github.com/TfxNexus' },
  { label: 'Open osu! profile', href: 'https://osu.ppy.sh/users/Tfx%20Nexus' },
  { label: 'Open YouTube', href: 'https://www.youtube.com/@TfxNexusOsu' },
]

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const navigate = useNavigate()

  const results = useMemo(
    () => ITEMS.filter(i => i.label.toLowerCase().includes(query.toLowerCase())),
    [query]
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
        role="dialog" aria-modal="true" aria-label="Command palette"
        className="w-full max-w-lg border"
        style={{ background: 'var(--bg-raised)', borderColor: 'var(--border-hairline-strong)' }}
      >
        <div className="flex items-center gap-2 px-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <Search size={15} style={{ color: 'var(--text-muted)' }} />
          <input
            autoFocus
            value={query}
            onChange={e => { setQuery(e.target.value); setIndex(0) }}
            onKeyDown={onInputKey}
            placeholder="Jump to a page or link"
            aria-label="Search commands"
            className="flex-1 py-3.5 text-sm bg-transparent focus-visible:outline-offset-[-2px]"
            style={{ color: 'var(--text-primary)' }}
          />
        </div>
        <ul role="listbox" className="py-1 max-h-72 overflow-auto">
          {results.length === 0 && (
            <li className="px-4 py-3 text-sm" style={{ color: 'var(--text-muted)' }}>No matches. Try "resume" or "github".</li>
          )}
          {results.map((item, i) => (
            <li
              key={item.label}
              role="option"
              aria-selected={i === index}
              onMouseEnter={() => setIndex(i)}
              onClick={() => run(item)}
              className="px-4 py-2.5 text-sm cursor-pointer"
              style={{
                color: i === index ? 'var(--text-primary)' : 'var(--text-secondary)',
                background: i === index ? 'var(--accent-dev-dim)' : 'transparent',
              }}
            >
              {item.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
