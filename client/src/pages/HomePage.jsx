import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import profile from '../data/profile.json'
import { motion, useInView } from 'framer-motion'
import { Cake, MapPin, GraduationCap, Music, Video, Globe2 } from 'lucide-react'
import { ScrollProgress } from '../components/ScrollProgress'
import { TiltCard } from '../components/TiltCard'
import { HoloCore } from '../components/HoloCore'
import { GalleryMarquee } from '../components/GalleryMarquee'
import { HeroBackdrop } from '../components/HeroBackdrop'
import { useLanguage } from '../i18n/context'

const SECTION_IDS = ['intro', 'facts', 'origin', 'developer', 'rmit', 'gaming', 'next']

function SlideSection({ children, fromRight = false, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px -15% 0px' })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, x: fromRight ? 40 : -40 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: fromRight ? 40 : -40 }}
      transition={{ duration: 0.5, delay: inView ? delay : 0, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

const quickFacts = [
  { Icon: Cake, id: 'born' },
  { Icon: Globe2, id: 'birthplace' },
  { Icon: MapPin, id: 'basedIn' },
  { Icon: GraduationCap, id: 'university' },
  { Icon: Music, id: 'osu' },
  { Icon: Video, id: 'youtube' },
]

export function HomePage() {
  const { t } = useLanguage()
  const sections = useMemo(() => SECTION_IDS.map(id => ({ id, label: t(`home.sec.${id}`) })), [t])


  return (
    <div className="relative">
      <HeroBackdrop />
      <ScrollProgress sections={sections} />

      {/* Hero */}
      <section id="intro" className="relative min-h-[88svh] flex items-center mb-16">
        <div className="relative px-4 sm:px-8 py-24 max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-8 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <h1
              className="text-6xl sm:text-8xl font-bold leading-[0.9] tracking-tight mb-8"
              style={{ color: 'var(--text-primary)' }}
            >
              {profile.name.split(' ').map(word => (
                <span key={word} className="block">{word}{' '}</span>
              ))}
            </h1>
            <p className="text-xl sm:text-3xl mb-5" style={{ color: 'var(--text-primary)' }}>
              {t('profile.tagline')}
            </p>
            <p
              className="text-base sm:text-lg leading-relaxed max-w-xl mb-10"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t('profile.bio')}
            </p>
            <div className="flex flex-wrap gap-3 font-mono-label text-xs">
              <Link
                to="/projects"
                className="px-6 py-3.5 rounded-sm font-medium transition-shadow hover:shadow-[0_0_32px_var(--accent-dev-dim)]"
                style={{ background: 'var(--accent-dev)', color: 'var(--on-accent)' }}
              >
                {t('home.viewProjects')}
              </Link>
              <Link
                to="/resume"
                className="px-6 py-3.5 rounded-sm border backdrop-blur-sm transition-colors hover:border-[var(--accent-dev)]"
                style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-primary)', background: 'var(--glass)' }}
              >
                {t('home.viewResume')}
              </Link>
              <a
                href={`mailto:${profile.contact.email}`}
                className="px-6 py-3.5 rounded-sm border backdrop-blur-sm transition-colors hover:border-[var(--accent-dev)]"
                style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-primary)', background: 'var(--glass)' }}
              >
                {t('home.getInTouch')}
              </a>
              <Link
                to="/history"
                className="px-6 py-3.5 rounded-sm border backdrop-blur-sm transition-colors"
                style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)', background: 'var(--glass)' }}
              >
                {t('home.history')}
              </Link>
            </div>
          </motion.div>
          <HoloCore />
        </div>
      </section>

      {/* Quick facts */}
      <section id="facts" className="px-4 sm:px-0 mb-20 max-w-5xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" style={{ perspective: 1200 }}>
          {quickFacts.map(({ Icon, id }, i) => (
            <motion.div key={id}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.05, duration: 0.4 }}
            >
              <TiltCard
                className="px-4 py-5 border backdrop-blur-md"
                style={{ background: 'var(--glass)', borderColor: 'var(--border-hairline-strong)' }}
              >
                <div className="flex items-center gap-2 mb-1.5" style={{ transform: 'translateZ(24px)' }}>
                  <Icon size={14} style={{ color: 'var(--accent-dev)' }} strokeWidth={1.75} />
                  <span className="font-mono-label text-xs" style={{ color: 'var(--text-muted)' }}>{t(`home.fact.${id}`)}</span>
                </div>
                <p className="text-sm font-medium" style={{ color: 'var(--text-primary)', transform: 'translateZ(24px)' }}>{t(`home.fact.${id}Value`)}</p>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      <GalleryMarquee />

      {/* Story sections */}
      <div className="space-y-24 px-4 sm:px-0 pb-24 max-w-5xl mx-auto">

        <div id="origin" className="max-w-2xl">
          <SlideSection fromRight={false}>
            <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{t('home.sec.origin')}</p>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('home.origin.title')}
            </h2>
            <p className="leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
              {t('home.origin.p1')}
            </p>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t('home.origin.p2')}
            </p>
            <div className="flex flex-wrap gap-2 mt-4 font-mono-label text-xs">
              {['home.origin.tag1', 'home.origin.tag2', 'home.origin.tag3'].map(k => (
                <span key={k} className="px-3 py-1 border rounded-sm" style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-secondary)' }}>{t(k)}</span>
              ))}
            </div>
          </SlideSection>
        </div>

        <div id="developer" className="max-w-2xl">
          <SlideSection fromRight={true}>
            <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{t('home.sec.developer')}</p>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('home.dev.title')}
            </h2>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t('home.dev.p')}
            </p>
          </SlideSection>
        </div>

        <div id="rmit" className="max-w-2xl">
          <SlideSection fromRight={false}>
            <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{t('home.rmit.label')}</p>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('home.rmit.title')}
            </h2>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {t('home.rmit.p')}
            </p>
          </SlideSection>
        </div>

        <div id="gaming">
          <SlideSection fromRight={false}>
          <div
            className="relative panel-clip halftone-bg p-8 sm:p-10 border"
            style={{ background: 'var(--accent-game-bg)', borderColor: 'var(--accent-game-border)' }}
          >
            <div className="absolute top-0 left-0 w-16 h-1" style={{ background: 'var(--accent-game)' }} />
            <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-game)' }}>{t('home.sec.gaming')}</p>
            <h2
              className="text-3xl sm:text-4xl font-bold italic mb-4"
              style={{ color: 'var(--game-title)', textShadow: '2px 2px 0 var(--accent-game)' }}
            >
              {t('home.gaming.title')}
            </h2>
            <p className="leading-relaxed mb-6 max-w-2xl" style={{ color: 'var(--game-text)' }}>
              {t('home.gaming.before')}
              <Link to="/games" className="underline underline-offset-4" style={{ color: 'var(--accent-game)' }}>{t('home.gaming.link')}</Link>
              {t('home.gaming.after')}
            </p>
            <div className="flex flex-wrap gap-2 font-mono-label text-xs">
              {['osu!', 'Valorant', 'Fortnite'].map(tag => (
                <span key={tag} className="panel-clip-sm px-3 py-1" style={{ background: 'var(--accent-game)', color: 'var(--on-accent)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          </SlideSection>
        </div>

        <div id="next" className="max-w-2xl">
          <SlideSection fromRight={true}>
            <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{t('home.sec.next')}</p>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('home.next.title')}
            </h2>
            <p className="leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
              {t('home.next.p')}
            </p>
            <div className="flex flex-wrap items-center gap-5 font-mono-label text-xs">
              <a
                href={`mailto:${profile.contact.email}`}
                className="px-5 py-3 font-medium"
                style={{ background: 'var(--accent-dev)', color: 'var(--on-accent)' }}
              >
                {t('home.getInTouch')}
              </a>
              <Link to="/projects" style={{ color: 'var(--accent-dev)' }}>{t('home.next.see')}</Link>
            </div>
          </SlideSection>
        </div>

      </div>
    </div>
  )
}
