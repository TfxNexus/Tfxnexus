import { useState } from 'react'
import data from '../data/chess-results.json'
import { addUp, percent } from '../lib/charts'
import { useLanguage } from '../i18n/context'

const OUTCOMES = ['win', 'draw', 'loss']
const CLASSES = ['bullet', 'blitz', 'rapid'].filter(c => data.classes[c])
const sum = list => list.reduce((a, b) => a + b, 0)

// Two bars, one per colour. The table below them holds the same numbers.
export function ChessResults() {
  const { t } = useLanguage()
  const [pick, setPick] = useState('all')
  const used = (pick === 'all' ? CLASSES : [pick]).map(c => data.classes[c])
  const sides = ['white', 'black'].map(color => ({ color, counts: addUp(used.map(c => c[color])) }))
  const endings = {}
  for (const c of used) for (const [how, n] of Object.entries(c.wins)) endings[how] = (endings[how] ?? 0) + n
  const wins = sum(Object.values(endings))

  return (
    <div className="gr-card gr-full">
      <h3>{t('results.title')}</h3>
      <p className="gr-note">{t('results.source', { n: sum(sides.flatMap(s => s.counts)).toLocaleString(), since: data.since, date: data.updated })}</p>
      <div className="gr-tabs" role="group" aria-label={t('results.class')}>
        {['all', ...CLASSES].map(c => (
          <button key={c} type="button" aria-pressed={c === pick} onClick={() => setPick(c)}>{c === 'all' ? t('results.all') : c[0].toUpperCase() + c.slice(1)}</button>
        ))}
      </div>
      <div className="gr-split">
        <div>
          {sides.map(({ color, counts }) => (
            <div key={color} className="gr-side" aria-hidden="true">
              <i className={`gr-king ${color}`}>♚</i>
              <div className="gr-bar">{counts.map((n, i) => <span key={OUTCOMES[i]} className={`gr-${OUTCOMES[i]}`} style={{ flexGrow: n }} />)}</div>
            </div>
          ))}
          <table className="gr-plain">
            <thead><tr><th scope="col">{t('results.color')}</th>{OUTCOMES.map(o => <th key={o} scope="col"><i className={`gr-dot gr-${o}`} aria-hidden="true" />{t(`results.${o}`)}</th>)}</tr></thead>
            <tbody>
              {sides.map(({ color, counts }) => (
                <tr key={color}><th scope="row">{t(`results.${color}`)}</th>{counts.map((n, i) => <td key={OUTCOMES[i]}><b>{percent(n / sum(counts))}</b> {n.toLocaleString()}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h4>{t('results.how')}</h4>
          <dl className="gr-how">
            {['checkmated', 'timeout', 'resigned', 'abandoned'].filter(h => endings[h]).map(h => (
              <div key={h} style={{ '--w': `${(endings[h] / wins) * 100}%` }}><dt>{t(`results.${h}`)}</dt><dd>{percent(endings[h] / wins)}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
