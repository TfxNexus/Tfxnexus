import { useEffect, useState } from 'react'
import { Terminal, Video, Music, Mail, Download } from 'lucide-react'
import profile from '../data/profile.json'
import { useLanguage } from '../i18n/context'

const links = [
  { key: 'footer.github', href: 'https://github.com/TfxNexus', Icon: Terminal },
  { label: 'YouTube', href: 'https://www.youtube.com/@TfxNexusOsu', Icon: Video },
  { key: 'side.osuLink', href: 'https://osu.ppy.sh/users/Tfx%20Nexus', Icon: Music },
]

const card = { borderColor: 'var(--border-hairline)', background: 'var(--bg-raised)' }

function useVietnamTime() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 30000)
    return () => clearInterval(id)
  }, [])
  return time
}

// A tiny osu! playfield: three circles joined by a slider path
function PlayfieldArt() {
  const dots = [[38, 104, 1, '--accent-dev'], [100, 48, 2, '--accent-game'], [162, 86, 3, '--accent-dev']]
  return (
    <svg viewBox="0 0 200 140" className="w-full" aria-hidden="true">
      <path d="M38 104 C 66 36, 128 30, 162 86" fill="none" stroke="var(--accent-game)" strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" opacity="0.6" />
      {dots.map(([x, y, n, c]) => (
        <g key={n}>
          <circle cx={x} cy={y} r="30" fill="none" stroke={`var(${c})`} strokeWidth="1.5" opacity="0.45" />
          <circle cx={x} cy={y} r="16" fill={`var(${c})`} fillOpacity="0.15" stroke={`var(${c})`} strokeWidth="2.5" />
          <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={`var(${c})`}>{n}</text>
        </g>
      ))}
    </svg>
  )
}

export function LeftSidebar() {
  const { t } = useLanguage()
  const time = useVietnamTime()
  return (
    <aside aria-label={t('side.status')} className="hidden xl:flex flex-col gap-4 w-56 flex-shrink-0 pt-8 sticky top-20 self-start">
      <div className="border p-4" style={card}>
        <p className="font-mono-label text-xs mb-3" style={{ color: 'var(--text-muted)' }}>{t('side.rightNow')}</p>
        <ul className="space-y-2.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ background: 'var(--accent-dev)' }} />
            {t('side.open')}
          </li>
          <li>{t('side.studying')}</li>
          <li>{t('side.city', { time })}</li>
        </ul>
      </div>
      <div className="border p-4" style={card}>
        <PlayfieldArt />
        <p className="font-mono-label text-xs mt-2 text-center" style={{ color: 'var(--text-muted)' }}>{t('side.osu')}</p>
      </div>
    </aside>
  )
}

export function RightSidebar() {
  const { t } = useLanguage()
  return (
    <aside aria-label={t('side.profile')} className="hidden xl:flex flex-col gap-4 w-56 flex-shrink-0 pt-8 sticky top-20 self-start">
      <div className="border p-4 flex flex-col items-center text-center gap-3" style={card}>
        <div
          className="w-16 h-16 flex items-center justify-center text-lg font-bold border"
          style={{ borderColor: 'var(--accent-dev-dim)', color: 'var(--accent-dev)' }}
        >
          JT
        </div>
        <div>
          <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Johnny Tran</p>
          <p className="font-mono-label text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>@TfxNexus</p>
        </div>
        <a
          href={`mailto:${profile.contact.email}`}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 font-mono-label text-xs"
          style={{ background: 'var(--accent-dev)', color: 'var(--on-accent)' }}
        >
          <Mail size={13} /> {t('side.email')}
        </a>
        <a
          href="/resume.pdf"
          download="Johnny_Tran_Resume.pdf"
          className="w-full flex items-center justify-center gap-2 px-3 py-2 font-mono-label text-xs border"
          style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-secondary)' }}
        >
          <Download size={13} /> {t('side.resume')}
        </a>
      </div>
      <div className="border p-4" style={card}>
        <p className="font-mono-label text-xs mb-3" style={{ color: 'var(--text-muted)' }}>{t('side.links')}</p>
        <div className="flex flex-col gap-2.5">
          {links.map(({ key, label, href, Icon }) => (
            <a key={key || label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
              <Icon size={14} strokeWidth={1.75} />
              {key ? t(key) : label}
            </a>
          ))}
        </div>
      </div>
    </aside>
  )
}
