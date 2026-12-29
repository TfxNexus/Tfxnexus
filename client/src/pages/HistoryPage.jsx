import { JourneyMap } from '../components/JourneyMap'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Baby, School, Gamepad2, Music, MapPin, Code2, Trophy,
  Video, Database, GraduationCap, Rocket,
} from 'lucide-react'
import { AnimatedPage } from '../components/AnimatedPage'
import { useLanguage } from '../i18n/context'

const events = [
  {
    image: '/photos/bangkok.webp',
    Icon: Baby,
  },
  {
    image: '/photos/school.webp',
    Icon: School,
  },
  {
    image: '/photos/controller.webp',
    Icon: Gamepad2,
  },
  {
    image: '/photos/osu.webp',
    Icon: Music,
  },
  {
    image: '/photos/saigon.webp',
    Icon: MapPin,
  },
  {
    image: '/photos/static-portfolio.webp',
    Icon: Code2,
  },
  {
    image: '/photos/fortnite.webp',
    Icon: Trophy,
  },
  {
    image: '/photos/youtube.webp',
    Icon: Video,
  },
  {
    image: '/photos/sql-database.webp',
    Icon: Database,
  },
  {
    image: '/photos/rmit.webp',
    Icon: GraduationCap,
  },
  {
    image: '/photos/portfolio-v2.webp',
    Icon: Rocket,
  },
]

function TimelineEvent({ event, index }) {
  const { t } = useLanguage()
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
          className="w-9 h-9 flex items-center justify-center rounded-full border z-10"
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
        className="flex-1 min-w-0 pb-16"
      >
        <p className="text-4xl font-extrabold tracking-tight leading-none mb-2" style={{ color: 'var(--accent-dev)' }}>{t(`history.e${index}.date`)}</p>
        <h2 className="text-xl font-bold mb-1.5" style={{ color: 'var(--text-primary)' }}>{t(`history.e${index}.title`)}</h2>
        <p className="leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>{t(`history.e${index}.text`)}</p>
        {event.image && (
          <img
            src={event.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full aspect-[16/9] object-cover rounded-3xl border"
            style={{ borderColor: 'var(--border-hairline-strong)' }}
          />
        )}
      </motion.div>
    </div>
  )
}

export function HistoryPage() {
  const { t } = useLanguage()
  return (
    <AnimatedPage>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-14">
          <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{t('history.label')}</p>
          <h1 className="page-title mb-3" style={{ color: 'var(--text-primary)' }}>{t('history.title')}</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{t('history.intro')}</p>
          <JourneyMap />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-[17px] top-4 bottom-4 w-px" style={{ background: 'var(--border-hairline-strong)' }} />

          <div className="flex flex-col">
            {events.map((event, i) => (
              <TimelineEvent key={i} event={event} index={i} />
            ))}
          </div>
        </div>

        {/* End marker */}
        <div className="flex items-center gap-3 pl-1">
          <div className="w-2 h-2 rounded-full" style={{ background: 'var(--accent-dev)' }} />
          <p className="font-mono-label text-xs" style={{ color: 'var(--text-muted)' }}>{t('history.more')}</p>
        </div>
      </div>
    </AnimatedPage>
  )
}