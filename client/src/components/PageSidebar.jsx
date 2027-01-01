import { useEffect, useState } from 'react'
import { Terminal, Video, Music, Mail, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import posts from '../data/posts.json'
import './sidebar.css'
import profile from '../data/profile.json'
import { useLanguage } from '../i18n/context'

const links = [
  { key: 'footer.github', href: 'https://github.com/TfxNexus', Icon: Terminal },
  { label: 'YouTube', href: 'https://www.youtube.com/@TfxNexusOsu', Icon: Video },
  { key: 'side.osuLink', href: 'https://osu.ppy.sh/users/Tfx%20Nexus', Icon: Music },
]

function useVietnamTime() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 30000)
    return () => clearInterval(id)
  }, [])
  return time
}

const aside = 'hidden xl:flex flex-col gap-4 w-56 flex-shrink-0 pt-8 sticky top-20 self-start'
const explore = [['/games', 'nav.games'], ['/projects', 'nav.projects'], ['/history', 'home.history']]

export function LeftSidebar() {
  const { t, lang } = useLanguage()
  const time = useVietnamTime()
  const latest = posts[0]
  return (
    <aside aria-label={t('side.status')} className={aside}>
      <div className="sb sb-glow">
        <p className="sb-label">{t('side.rightNow')}</p>
        <p className="sb-clock">{time}</p>
        <p>{t('side.city', { time: '' }).replace(/[\s,·:(–-]+\)?$/, '')}</p>
        <p className="sb-open">{t('side.open')}</p>
        <p>{t('side.studying')}</p>
      </div>
      {latest && (
        <Link to={`/blog/${latest.slug}`} className="sb sb-link">
          <p className="sb-label">{t('side.latest')}</p>
          <b>{(lang === 'vi' && latest.vi?.title) || latest.title}</b>
        </Link>
      )}
    </aside>
  )
}

export function RightSidebar() {
  const { t } = useLanguage()
  return (
    <aside aria-label={t('side.profile')} className={aside}>
      <div className="sb sb-glow sb-center">
        <div className="sb-avatar" aria-hidden="true">JT</div>
        <b>Johnny Tran</b>
        <p>@TfxNexus</p>
        <a className="sb-btn sb-primary" href={`mailto:${profile.contact.email}`}><Mail size={13} /> {t('side.email')}</a>
        <a className="sb-btn" href="/resume.pdf" download="Johnny_Tran_Resume.pdf"><Download size={13} /> {t('side.resume')}</a>
        <div className="sb-icons">
          {links.map(({ key, label, href, Icon }) => (
            <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={key ? t(key) : label} title={key ? t(key) : label}><Icon size={16} /></a>
          ))}
        </div>
      </div>
      <nav className="sb sb-nav" aria-label={t('side.links')}>
        {explore.map(([to, key]) => <Link key={to} to={to}>{t(key)}<span aria-hidden="true">→</span></Link>)}
      </nav>
    </aside>
  )
}
