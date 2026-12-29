import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Trophy } from 'lucide-react'
import { ACHIEVEMENTS, EVENT, ROUTES, achieve, read, save, unlock } from '../lib/achievements'
import { useLanguage } from '../i18n/context'

export function Achievements() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const [owned, setOwned] = useState(read)
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const list = useRef(owned)

  useEffect(() => {
    const onUnlock = ({ detail }) => {
      const added = unlock(list.current, detail)
      if (!added.length) return
      list.current = [...list.current, ...added]
      save(list.current)
      setOwned(list.current)
      setToast(added.at(-1))
    }
    window.addEventListener(EVENT, onUnlock)
    return () => window.removeEventListener(EVENT, onUnlock)
  }, [])

  // Runs after the listener above is in place.
  useEffect(() => {
    const id = pathname.startsWith('/blog/') ? 'blog' : ROUTES[pathname]
    if (id) achieve(id)
  }, [pathname])

  useEffect(() => {
    if (!toast) return undefined
    const timer = setTimeout(() => setToast(null), 3500)
    return () => clearTimeout(timer)
  }, [toast])

  if (!owned.length) return null
  const box = { borderColor: 'var(--border-hairline-strong)', background: 'var(--bg-raised)', color: 'var(--text-primary)' }
  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2">
      <p role="status" className={toast ? 'achievement-toast border rounded-xl px-4 py-2 text-sm shadow-lg' : 'sr-only'} style={box}>
        {toast && <>🏆 {t(`achievement.${toast}`)}</>}
      </p>
      {open && (
        <ul className="border rounded-xl p-4 text-sm space-y-2 shadow-lg w-64" style={box}>
          {ACHIEVEMENTS.map(id => (
            <li key={id} style={{ opacity: owned.includes(id) ? 1 : 0.45 }}>{owned.includes(id) ? '🏆' : '🔒'} {t(`achievement.${id}`)}</li>
          ))}
        </ul>
      )}
      <button type="button" aria-expanded={open} aria-label={`${owned.length}/${ACHIEVEMENTS.length} ${t('achievement.title')}`} onClick={() => setOpen(o => !o)} className="flex items-center gap-2 border rounded-full p-3 sm:px-3 sm:py-2 text-xs shadow-lg" style={box}>
        <Trophy size={16} aria-hidden="true" /> <span className="hidden sm:inline">{owned.length}/{ACHIEVEMENTS.length}</span>
      </button>
    </div>
  )
}
