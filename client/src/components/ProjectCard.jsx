import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Terminal, ExternalLink, Gamepad2, Code2, Lock, FileText } from 'lucide-react'
import profile from '../data/profile.json'
import { SkillTag } from './SkillTag'
import { TiltCard } from './TiltCard'
import { caseStudies } from '../data/caseStudies'
import { trackEvent } from '../lib/track'
import { useLanguage } from '../i18n/context'

const categoryIcon = {
  Games: Gamepad2,
  Projects: Code2,
}

export function ProjectCard({ project, index = 0, category }) {
  const { t } = useLanguage()
  const { title, description, techStack, repoUrl, liveUrl, imageUrl, private: isPrivate } = project
  const Icon = categoryIcon[category] || Code2
  const study = caseStudies.find(c => c.projectId === project.id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: 'easeOut' }}
      className="h-full"
      style={{ perspective: 1000 }}
    >
      <TiltCard
        max={6}
        className="border flex flex-col h-full group transition-colors duration-200 hover:border-[var(--accent-dev-dim)]"
        style={{ background: 'var(--bg-raised)', borderColor: 'var(--border-hairline)' }}
      >
      {/* Top accent line, appears on hover */}
      <div
        className="h-0.5 w-full scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
        style={{ background: 'var(--accent-dev)' }}
      />

      {/* Image area */}
      {imageUrl ? (
        <div className="relative w-full h-44 overflow-hidden flex-shrink-0" style={{ background: 'var(--bg)' }}>
          <img
            src={imageUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      ) : (
        <div
          className="relative w-full h-24 flex-shrink-0 flex items-center justify-center border-b"
          style={{ background: 'var(--bg)', borderColor: 'var(--border-hairline)' }}
        >
          <Icon size={32} strokeWidth={1.25} style={{ color: 'var(--text-muted)' }} />
        </div>
      )}

      {/* Content */}
      <div className="relative flex-1 flex flex-col gap-2.5 p-5">
        <h3 className="text-base font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
          {title}
        </h3>
        <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--text-secondary)' }}>{description}</p>

        {techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {techStack.map(skill => (
              <SkillTag key={skill} skill={skill} />
            ))}
          </div>
        )}

        {(repoUrl || liveUrl || isPrivate || study) && (
          <div className="flex gap-4 pt-3 mt-auto border-t" style={{ borderColor: 'var(--border-hairline)' }}>
            {study && (
              <Link
                to={`/projects/${study.id}`}
                onClick={() => trackEvent('project_click', { id: project.id, target: 'case_study' })}
                className="flex items-center gap-1.5 font-mono-label text-xs transition-colors"
                style={{ color: 'var(--accent-dev)' }}
              >
                <FileText size={13} strokeWidth={1.75} /> {t('card.caseStudy')}
              </Link>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                onClick={() => trackEvent('project_click', { id: project.id, target: 'source' })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-mono-label text-xs transition-colors"
                style={{ color: 'var(--accent-dev)' }}
              >
                <Terminal size={13} strokeWidth={1.75} /> {t('card.source')}
              </a>
            )}
            {isPrivate && (
              <a
                href={`mailto:${profile.contact.email}?subject=${encodeURIComponent('Code access request: ' + title)}`}
                className="flex items-center gap-1.5 font-mono-label text-xs"
                style={{ color: 'var(--text-muted)' }}
                title="The repository is private. Email to request access."
              >
                <Lock size={13} strokeWidth={1.75} /> {t('card.private')}
              </a>
            )}
            {liveUrl && (
              <a
                href={liveUrl}
                onClick={() => trackEvent('project_click', { id: project.id, target: 'visit' })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-mono-label text-xs transition-colors"
                style={{ color: 'var(--accent-dev)' }}
              >
                <ExternalLink size={13} strokeWidth={1.75} /> {t('card.visit')}
              </a>
            )}
          </div>
        )}
      </div>
      </TiltCard>
    </motion.div>
  )
}