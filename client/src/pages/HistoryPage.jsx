import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Baby, School, Gamepad2, Music, MapPin, Code2, Trophy,
  Video, Database, GraduationCap, Rocket,
} from 'lucide-react'
import { AnimatedPage } from '../components/AnimatedPage'

const events = [
  {
    date: '2006',
    title: 'Born in Bangkok, Thailand',
    image: '/art/bangkok.svg',
    description: 'Born in Bangkok to Vietnamese parents who hold American passports.',
    Icon: Baby,
  },
  {
    date: '2010',
    title: 'Early childhood in Bangkok',
    image: '/art/school.svg',
    description: 'Grew up in Bangkok and went to school there.',
    Icon: School,
  },
  {
    date: '2014',
    title: 'First steps into gaming',
    image: '/art/controller.svg',
    description: 'Started playing video games, mostly casual ones at first.',
    Icon: Gamepad2,
  },
  {
    date: '2018',
    title: 'Discovered osu!',
    image: '/art/osu.svg',
    description: 'Started playing osu! competitively. It has been my main game ever since.',
    Icon: Music,
  },
  {
    date: '2020',
    title: 'Moved to Vietnam',
    image: '/art/saigon.svg',
    description: 'My family moved from Bangkok to Ho Chi Minh City.',
    Icon: MapPin,
  },
  {
    date: '2021',
    title: 'Started coding',
    image: '/art/static-portfolio.svg',
    description: 'Wrote my first HTML and CSS.',
    Icon: Code2,
  },
  {
    date: '2023',
    title: 'Reached Fortnite Unreal rank',
    image: '/art/fortnite.svg',
    description: 'Reached Unreal, the top rank in Fortnite Ranked.',
    Icon: Trophy,
  },
  {
    date: '2023',
    title: 'Started YouTube channel',
    image: '/art/youtube.svg',
    description: 'Launched @TfxNexusOsu to share osu! gameplay and gaming highlights. It now has over 1,000 subscribers.',
    Icon: Video,
  },
  {
    date: '2024',
    title: 'Backend project',
    image: '/art/sql-database.svg',
    description: 'Built a SQL database with a friend for a backend project: tables, views and a connection to a frontend.',
    Icon: Database,
  },
  {
    date: 'March 2025',
    title: 'Started at RMIT University',
    image: '/art/cap.svg',
    description: 'Began my degree at RMIT with a 50% merit scholarship.',
    Icon: GraduationCap,
  },
  {
    date: 'Now',
    title: 'Studying and building',
    image: '/art/portfolio-v2.svg',
    description: 'Working on projects, studying at RMIT and looking for an internship.',
    Icon: Rocket,
  },
]

function TimelineEvent({ event }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-15% 0px -15% 0px' })
  const { Icon } = event

  return (
    <div ref={ref} className="relative flex gap-5">
      {/* Marker */}
      <div className="relative flex-shrink-0 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.3 }}
          className="w-9 h-9 flex items-center justify-center border z-10"
          style={{ borderColor: 'var(--accent-dev)', background: 'var(--bg)' }}
        >
          <Icon size={15} strokeWidth={1.75} style={{ color: 'var(--accent-dev)' }} />
        </motion.div>
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: 24 }}
        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="flex-1 pb-10"
      >
        <p className="font-mono-label text-xs mb-1" style={{ color: 'var(--accent-dev)' }}>{event.date}</p>
        <h3 className="text-base font-bold mb-1.5" style={{ color: 'var(--text-primary)' }}>{event.title}</h3>
        <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>{event.description}</p>
        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            loading="lazy"
            decoding="async"
            className="w-full h-40 sm:h-48 object-cover border"
            style={{ borderColor: 'var(--border-hairline-strong)' }}
          />
        )}
      </motion.div>
    </div>
  )
}

export function HistoryPage() {
  return (
    <AnimatedPage>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-14">
          <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>Timeline</p>
          <h1 className="text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>My history</h1>
          <p style={{ color: 'var(--text-secondary)' }}>From Bangkok to Ho Chi Minh City, and from HTML to full-stack projects.</p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-[17px] top-4 bottom-4 w-px" style={{ background: 'var(--border-hairline-strong)' }} />

          <div className="flex flex-col">
            {events.map((event, i) => (
              <TimelineEvent key={i} event={event} />
            ))}
          </div>
        </div>

        {/* End marker */}
        <div className="flex items-center gap-3 pl-1">
          <div className="w-2 h-2 rounded-full" style={{ background: 'var(--accent-dev)' }} />
          <p className="font-mono-label text-xs" style={{ color: 'var(--text-muted)' }}>To be continued...</p>
        </div>
      </div>
    </AnimatedPage>
  )
}