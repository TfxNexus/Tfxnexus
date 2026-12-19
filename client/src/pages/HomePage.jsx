import { Suspense, lazy, useRef } from 'react'
import { Link } from 'react-router-dom'
import profile from '../data/profile.json'
import { motion, useInView } from 'framer-motion'
import { Cake, MapPin, GraduationCap, Music, Video, Globe2 } from 'lucide-react'
import { ScrollProgress } from '../components/ScrollProgress'
import { TiltCard } from '../components/TiltCard'
import { HitCircleGame } from '../components/HitCircleGame'
import { GalleryMarquee } from '../components/GalleryMarquee'

const Scene3D = lazy(() => import('../components/Scene3D'))

const sections = [
  { id: 'hero', label: 'Intro' },
  { id: 'facts', label: 'Quick facts' },
  { id: 'origin', label: 'My story' },
  { id: 'developer', label: 'Who I am' },
  { id: 'rmit', label: 'Scholarship' },
  { id: 'gaming', label: 'Beyond the code' },
  { id: 'next', label: "What's next" },
]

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
  { Icon: Cake, label: 'Born', value: '2006' },
  { Icon: Globe2, label: 'Birthplace', value: 'Bangkok, Thailand' },
  { Icon: MapPin, label: 'Based in', value: 'Vietnam (since 2020)' },
  { Icon: GraduationCap, label: 'University', value: 'RMIT, 50% Scholarship' },
  { Icon: Music, label: 'osu!', value: 'Competitive since 2018' },
  { Icon: Video, label: 'YouTube', value: 'Over 1,000 subscribers' },
]

export function HomePage() {


  return (
    <div className="relative">
      <Suspense fallback={null}><Scene3D /></Suspense>
      <ScrollProgress sections={sections} />

      {/* Hero */}
      <section id="hero" className="relative min-h-[88svh] flex items-center mb-16">
        <div className="relative px-4 sm:px-8 py-24 max-w-5xl mx-auto w-full">
          <HitCircleGame />
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
            <h1
              className="text-6xl sm:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tight mb-8"
              style={{ color: 'var(--text-primary)' }}
            >
              {profile.name.split(' ').map(word => (
                <span key={word} className="block">{word}</span>
              ))}
            </h1>
            <p className="text-xl sm:text-3xl mb-5" style={{ color: 'var(--text-primary)' }}>
              {profile.tagline}
            </p>
            <p
              className="text-base sm:text-lg leading-relaxed max-w-xl mb-10"
              style={{ color: 'var(--text-secondary)' }}
            >
              {profile.bio}
            </p>
            <div className="flex flex-wrap gap-3 font-mono-label text-xs">
              <Link
                to="/projects"
                className="px-6 py-3.5 rounded-sm font-medium transition-shadow hover:shadow-[0_0_32px_var(--accent-dev-dim)]"
                style={{ background: 'var(--accent-dev)', color: 'var(--on-accent)' }}
              >
                View projects
              </Link>
              <Link
                to="/resume"
                className="px-6 py-3.5 rounded-sm border backdrop-blur-sm transition-colors hover:border-[var(--accent-dev)]"
                style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-primary)', background: 'var(--glass)' }}
              >
                View resume
              </Link>
              <a
                href={`mailto:${profile.contact.email}`}
                className="px-6 py-3.5 rounded-sm border backdrop-blur-sm transition-colors hover:border-[var(--accent-dev)]"
                style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-primary)', background: 'var(--glass)' }}
              >
                Get in touch
              </a>
              <Link
                to="/history"
                className="px-6 py-3.5 rounded-sm border backdrop-blur-sm transition-colors"
                style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)', background: 'var(--glass)' }}
              >
                My history
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick facts */}
      <section id="facts" className="px-4 sm:px-0 mb-20 max-w-5xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" style={{ perspective: 1200 }}>
          {quickFacts.map(({ Icon, label, value }, i) => (
            <motion.div key={label}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.05, duration: 0.4 }}
            >
              <TiltCard
                className="px-4 py-5 border backdrop-blur-md"
                style={{ background: 'var(--glass)', borderColor: 'var(--border-hairline-strong)' }}
              >
                <div className="flex items-center gap-2 mb-1.5" style={{ transform: 'translateZ(24px)' }}>
                  <Icon size={14} style={{ color: 'var(--accent-dev)' }} strokeWidth={1.75} />
                  <span className="font-mono-label text-xs" style={{ color: 'var(--text-muted)' }}>{label}</span>
                </div>
                <p className="text-sm font-medium" style={{ color: 'var(--text-primary)', transform: 'translateZ(24px)' }}>{value}</p>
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
            <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>My story</p>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Born in Bangkok, raised in Vietnam
            </h2>
            <p className="leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
              I was born in Bangkok, Thailand to Vietnamese parents who both hold American passports.
              I grew up there until my family moved to Ho Chi Minh City in 2020.
            </p>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              I wrote my first HTML and CSS in 2021 and have been building web projects ever since.
            </p>
            <div className="flex flex-wrap gap-2 mt-4 font-mono-label text-xs">
              {['Bangkok born', 'Vietnam based', 'US passport'].map(t => (
                <span key={t} className="px-3 py-1 border rounded-sm" style={{ borderColor: 'var(--border-hairline-strong)', color: 'var(--text-secondary)' }}>{t}</span>
              ))}
            </div>
          </SlideSection>
        </div>

        <div id="developer" className="max-w-2xl">
          <SlideSection fromRight={true}>
            <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>Who I am</p>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              How I got into code
            </h2>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              I started with HTML and CSS because I wanted to build things from scratch. Since then
              I've moved on to React, Node and SQL, and built a backend database project with a friend, worked on group projects at RMIT, and made this site.
            </p>
          </SlideSection>
        </div>

        <div id="rmit" className="max-w-2xl">
          <SlideSection fromRight={false}>
            <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>Academic</p>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              50% RMIT scholarship
            </h2>
            <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              I started my Bachelor of Information Technology at RMIT University in March 2025 with
              a 50% merit scholarship.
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
            <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-game)' }}>Beyond the code</p>
            <h2
              className="text-3xl sm:text-4xl font-bold italic mb-4"
              style={{ color: 'var(--game-title)', textShadow: '2px 2px 0 var(--accent-game)' }}
            >
              Competitive gaming
            </h2>
            <p className="leading-relaxed mb-6 max-w-2xl" style={{ color: 'var(--game-text)' }}>
              I've played osu! competitively since 2018, and it taught me to practise deliberately and
              stay calm under pressure. Live stats for osu!, Valorant, Fortnite and more are on
              the{' '}
              <Link to="/projects" style={{ color: 'var(--accent-game)' }}>projects page</Link>.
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
            <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>What's next</p>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Looking for an internship
            </h2>
            <p className="leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
              I want to work on real products with a team. I'm comfortable with React, Node and SQL,
              and I've tested and deployed projects in group work at RMIT.
            </p>
            <div className="flex flex-wrap items-center gap-5 font-mono-label text-xs">
              <a
                href={`mailto:${profile.contact.email}`}
                className="px-5 py-3 font-medium"
                style={{ background: 'var(--accent-dev)', color: 'var(--on-accent)' }}
              >
                Get in touch
              </a>
              <Link to="/projects" style={{ color: 'var(--accent-dev)' }}>See my work →</Link>
            </div>
          </SlideSection>
        </div>

      </div>
    </div>
  )
}
