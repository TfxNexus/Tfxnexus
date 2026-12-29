import { useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import profile from '../data/profile.json'
import projects from '../data/projects.json'
import { savedRows } from '../lib/statRows'
import { ScrollProgress } from '../components/ScrollProgress'
import { HoloCore } from '../components/HoloCore'
import { GalleryMarquee } from '../components/GalleryMarquee'
import { HeroBackdrop } from '../components/HeroBackdrop'
import { useLanguage } from '../i18n/context'
import { trackEvent } from '../lib/track'
import './home.css'

const SECTION_IDS = ['intro', 'work', 'origin', 'gaming', 'next']
const byId = id => projects.find(p => p.id === id)

const FEATURED = [
  { id: 'knightfall', to: '/projects/knightfall-chess', shot: '/photos/knightfall.webp' },
  { id: 'deepforge', to: '/projects/deepforge', shot: '/photos/deepforge.webp' },
  { id: 'wildlands', to: '/projects/wildlands', shot: '/photos/wildlands.webp' },
]

// Saved values, so the home page never waits for the API. Live ones are on /games.
const saved = (id, label) => {
  const { stats } = byId(id)
  return stats.live ? savedRows(stats).find(([name]) => name === label)?.[1] : stats.value
}
const RANKS = [
  ['Fortnite', saved('fortnite')],
  ['MCSR Ranked', saved('minecraft', 'Rank')],
  ['Chess bullet', saved('chess', 'Bullet')],
]

// The three games as floating windows that lean towards the pointer.
function Stage() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let raf = 0
    const move = e => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        ref.current?.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3))
        ref.current?.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3))
      })
    }
    addEventListener('pointermove', move, { passive: true })
    return () => { cancelAnimationFrame(raf); removeEventListener('pointermove', move) }
  }, [])
  return (
    <div ref={ref} className="stage">
      <svg className="stage-ring" viewBox="0 0 200 200" aria-hidden="true">
        <circle className="ring-hit" cx="100" cy="100" r="52" />
        <circle className="ring-approach" cx="100" cy="100" r="96" />
      </svg>
      <div className="stage-tilt">
        {FEATURED.map(({ id, to, shot }) => (
          <Link key={id} to={to} className={`win win-${id}`} onClick={() => trackEvent('project_click', { id, target: 'card' })}>
            <img src={shot} alt="" width="960" height="540" fetchPriority="high" />
            <span>{byId(id).title}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

function Showcase({ id, to, shot, t }) {
  const project = byId(id)
  return (
    <article className={`show show-${id}`}>
      <div className="show-text">
        <h3>{project.title}</h3>
        <p>{t(`home.work.${id}`)}</p>
        <ul aria-label={t('detail.tech')}>{project.techStack.map(name => <li key={name}>{name}</li>)}</ul>
        <div className="show-links">
          <Link to={to} className="btn btn-light" onClick={() => trackEvent('project_click', { id, target: 'case_study' })}>
            {t('card.caseStudy')}<span className="sr-only">: {project.title}</span> <ArrowRight size={18} aria-hidden="true" />
          </Link>
          {(project.liveUrl || project.repoUrl) && (
            <a href={project.liveUrl || project.repoUrl} className="btn btn-line" target="_blank" rel="noopener noreferrer"
              onClick={() => trackEvent('project_click', { id, target: project.liveUrl ? 'visit' : 'source' })}>
              {t(project.liveUrl ? 'card.visit' : 'card.source')}<span className="sr-only">: {project.title}</span> <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
      <div className="show-shot"><img src={shot} alt="" width="960" height="540" loading="lazy" decoding="async" /></div>
    </article>
  )
}

export function HomePage() {
  const { t } = useLanguage()
  const sections = useMemo(() => SECTION_IDS.map(id => ({ id, label: t(`home.sec.${id}`) })), [t])

  return (
    <div className="home">
      <HeroBackdrop />
      <ScrollProgress sections={sections} />

      <section id="intro" className="hero wrap">
        <div className="hero-text">
          <h1>{profile.name.split(' ').map(word => <span key={word}>{word}{' '}</span>)}</h1>
          <p className="hero-tag">{t('profile.tagline')}</p>
          <p className="hero-bio">{t('profile.bio')}</p>
          <div className="hero-links">
            <Link to="/projects" className="btn btn-main">{t('home.viewProjects')} <ArrowRight size={18} aria-hidden="true" /></Link>
            <Link to="/resume" className="btn btn-line">{t('home.viewResume')}</Link>
            <Link to="/contact" className="btn btn-line">{t('home.getInTouch')}</Link>
          </div>
        </div>
        <Stage />
      </section>

      <section id="work" className="wrap">
        <div className="sec-head">
          <h2>{t('home.work.title')}</h2>
          <Link to="/projects">{t('home.next.see')}</Link>
        </div>
        <div className="shows">{FEATURED.map(f => <Showcase key={f.id} {...f} t={t} />)}</div>
      </section>

      <section id="origin" className="wrap">
        <h2 className="big">{t('home.origin.title')}</h2>
        <div className="bento">
          <div className="tile tile-saigon">
            <img src="/photos/saigon.webp" alt="" width="960" height="540" loading="lazy" decoding="async" />
            <div>
              <h3>{t('journey.saigon')}</h3>
              <p>{t('home.origin.p1')}</p>
              <Link to="/history">{t('home.history')} <ArrowRight size={18} aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="tile tile-bangkok">
            <img src="/photos/bangkok.webp" alt="" width="960" height="540" loading="lazy" decoding="async" />
            <div><h3>{t('home.fact.birthplaceValue')}</h3><p>{t('home.fact.born')} {t('home.fact.bornValue')}</p></div>
          </div>
          <div className="tile tile-code">
            <h3>{t('home.dev.title')}</h3>
            <p>{t('home.dev.p')}</p>
          </div>
          <div className="tile tile-rmit">
            <img src="/photos/rmit.webp" alt="" width="960" height="540" loading="lazy" decoding="async" />
            <div>
              <strong aria-hidden="true">50%</strong>
              <div><h3>{t('home.rmit.title')}</h3><p>{t('home.rmit.p')}</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="gaming" className="arena">
        <svg className="arena-rings" viewBox="0 0 600 600" aria-hidden="true">
          {[90, 170, 250, 295].map(r => <circle key={r} cx="300" cy="300" r={r} />)}
        </svg>
        <div className="wrap">
          <h2>{t('home.gaming.title')}</h2>
          <p className="arena-rank"><strong>{saved('osu', 'Global rank')}</strong><span>{t('games.head.osu')}</span></p>
          <dl>{[...RANKS, [t('games.head.youtube'), saved('youtube', 'Subscribers')]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p className="arena-text">
            {t('home.gaming.before')}<Link to="/games">{t('home.gaming.link')}</Link>{t('home.gaming.after')}
          </p>
        </div>
      </section>

      <GalleryMarquee />

      <section id="next" className="finale">
        <div className="wrap">
          <div>
            <h2>{t('home.next.title')}</h2>
            <p>{t('home.next.p')}</p>
            <div className="hero-links">
              <a href={`mailto:${profile.contact.email}`} className="btn btn-light"><Mail size={18} aria-hidden="true" /> {t('home.getInTouch')}</a>
              <Link to="/resume" className="btn btn-line">{t('home.viewResume')}</Link>
            </div>
          </div>
          <HoloCore />
        </div>
      </section>
    </div>
  )
}
