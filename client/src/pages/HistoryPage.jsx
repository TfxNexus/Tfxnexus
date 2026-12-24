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
    image: '/art/bangkok.svg',
    Icon: Baby,
  },
  {
    image: '/art/school.svg',
    Icon: School,
  },
  {
    image: '/art/controller.svg',
    Icon: Gamepad2,
  },
  {
    image: '/art/osu.svg',
    Icon: Music,
  },
  {
    image: '/art/saigon.svg',
    Icon: MapPin,
  },
  {
    image: '/art/static-portfolio.svg',
    Icon: Code2,
  },
  {
    image: '/art/fortnite.svg',
    Icon: Trophy,
  },
  {
    image: '/art/youtube.svg',
    Icon: Video,
  },
  {
    image: '/art/sql-database.svg',
    Icon: Database,
  },
  {
    image: '/art/cap.svg',
    Icon: GraduationCap,
  },
  {
    image: '/art/portfolio-v2.svg',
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
        <p className="font-mono-label text-xs mb-1" style={{ color: 'var(--accent-dev)' }}>{t(`history.e${index}.date`)}</p>
        <h2 className="text-base font-bold mb-1.5" style={{ color: 'var(--text-primary)' }}>{t(`history.e${index}.title`)}</h2>
        <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>{t(`history.e${index}.text`)}</p>
        {event.image && (
          <img
            src={event.image.replace('/art/', '/photos/').replace('.svg', '.jpg')}
            onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = event.image }}
            alt=""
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
  const { t } = useLanguage()
  return (
    <AnimatedPage>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-14">
          <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{t('history.label')}</p>
          <h1 className="text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{t('history.title')}</h1>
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