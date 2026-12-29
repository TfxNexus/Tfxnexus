import { trackEvent } from '../lib/track'
import { useState } from 'react'
import { Download } from 'lucide-react'
import resume from '../data/resume.json'
import { AnimatedPage } from '../components/AnimatedPage'
import { SkillTag } from '../components/SkillTag'
import { SkillSphere } from '../components/SkillSphere'
import { CaseStudies } from '../components/CaseStudies'
import { caseStudies } from '../data/caseStudies'
import { useLanguage } from '../i18n/context'

const allSkills = [...new Set([...resume.skills, ...caseStudies.flatMap(c => c.tech)])]

export function ResumePage() {
  const { t } = useLanguage()
  const [active, setActive] = useState(null)


  return (
    <AnimatedPage>
      <div className="resume-page max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-14">

        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{t('resume.label')}</p>
            <h1 className="text-4xl font-bold" style={{ color: 'var(--text-primary)' }}>{t('resume.title')}</h1>
          </div>
          <a
            href="/resume.pdf"
            download="Johnny_Tran_Resume.pdf"
            onClick={() => trackEvent('resume_download')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 font-mono-label text-xs transition-colors duration-150"
            style={{ background: 'var(--accent-dev)', color: 'var(--on-accent)' }}
          >
            <Download size={14} strokeWidth={2} /> {t('resume.download')}
          </a>
        </div>

        {/* Experience */}
        {resume.experience.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-6">
              <h2 className="font-mono-label text-xs whitespace-nowrap" style={{ color: 'var(--accent-dev)' }}>{t('resume.experience')}</h2>
              <div className="flex-1 h-px" style={{ background: 'var(--border-hairline)' }} />
            </div>
            <div className="space-y-px" style={{ background: 'var(--border-hairline)', border: '1px solid var(--border-hairline)' }}>
              {resume.experience.map((entry, i) => (
                <div key={i} className="p-5" style={{ background: 'var(--bg-raised)' }}>
                  <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                    <div>
                      <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>{entry.title}</h3>
                      <p className="text-sm" style={{ color: 'var(--accent-dev)' }}>{entry.company}</p>
                    </div>
                    <span className="font-mono-label text-xs px-2.5 py-1 border" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-hairline-strong)' }}>
                      {entry.period}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{entry.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {resume.education.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-6">
              <h2 className="font-mono-label text-xs whitespace-nowrap" style={{ color: 'var(--accent-dev)' }}>{t('resume.education')}</h2>
              <div className="flex-1 h-px" style={{ background: 'var(--border-hairline)' }} />
            </div>
            <div className="space-y-px" style={{ background: 'var(--border-hairline)', border: '1px solid var(--border-hairline)' }}>
              {resume.education.map((entry, i) => (
                <div key={i} className="p-5" style={{ background: 'var(--bg-raised)' }}>
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>{entry.degree}</h3>
                      <p className="text-sm" style={{ color: 'var(--accent-dev)' }}>{entry.institution}</p>
                      {entry.note && <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{entry.note}</p>}
                    </div>
                    <span className="font-mono-label text-xs px-2.5 py-1 border" style={{ color: 'var(--text-muted)', borderColor: 'var(--border-hairline-strong)' }}>
                      {entry.period}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Case studies */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="font-mono-label text-xs whitespace-nowrap" style={{ color: 'var(--accent-dev)' }}>{t('resume.caseStudies')}</h2>
            <div className="flex-1 h-px" style={{ background: 'var(--border-hairline)' }} />
          </div>
          <CaseStudies active={active} />
        </section>

        {/* Skills */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="font-mono-label text-xs whitespace-nowrap" style={{ color: 'var(--accent-dev)' }}>{t('resume.skills')}</h2>
            <div className="flex-1 h-px" style={{ background: 'var(--border-hairline)' }} />
          </div>
          <SkillSphere skills={allSkills} active={active} onActive={setActive} />
          <div className="flex flex-wrap gap-2 mt-6">
            {resume.skills.map(skill => (
              <SkillTag key={skill} skill={skill} />
            ))}
          </div>
        </section>

      </div>
    </AnimatedPage>
  )
}