import { useState } from 'react'
import data from '../data/knightfall-levels.json'
import { levelScore } from '../lib/charts'
import { useLanguage } from '../i18n/context'
import './graphs.css'

const LEVELS = ['Beginner', 'Casual', 'Club', 'Strong', 'Master']

export function LevelGrid() {
  const { t } = useLanguage()
  const [pick, setPick] = useState(null)
  const picked = pick && levelScore(data.results, ...pick)
  return (
    <div className="gr gr-card gr-flat">
      <p style={{ color: 'var(--text-secondary)' }}>{t('levels.intro')}</p>
      <div className="gr-heatbox" tabIndex={0} role="group" aria-label={t('levels.title')}>
        <table className="gr-heat">
          <thead><tr><td />{LEVELS.map(l => <th key={l} scope="col">{l}</th>)}</tr></thead>
          <tbody>
            {LEVELS.map((name, r) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {LEVELS.map((other, c) => {
                  const s = levelScore(data.results, r + 1, c + 1)
                  if (!s) return <td key={other} className="none">·</td>
                  return (
                    <td key={other}>
                      <button type="button" aria-pressed={pick?.[0] === r + 1 && pick?.[1] === c + 1} onClick={() => setPick([r + 1, c + 1])} style={{ '--s': `${Math.round(s.score * 100)}%` }} className={s.score > 0.7 ? 'hot' : ''}>
                        {Math.round(s.score * 100)}%
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p aria-live="polite" className="gr-pick">{picked ? t('levels.detail', { a: LEVELS[pick[0] - 1], b: LEVELS[pick[1] - 1], ...picked }) : t('levels.pick')}</p>
      <p className="gr-note">{t('levels.note')}</p>
    </div>
  )
}
