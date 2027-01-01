import { useState } from 'react'
import history from '../data/history.json'
import chess from '../data/chess-history.json'
import { ChessResults } from './ChessResults'
import './graphs.css'

// [source, key, lower is better]. Names are `metric.<source>.<key>` in the dictionaries.
const METRICS = [
  ['osu', 'pp'], ['osu', 'rank', true], ['osu', 'countryRank', true], ['osu', 'accuracy'], ['youtube', 'subscribers'],
  ['youtube', 'views'], ['draftout', 'elo'], ['mcsr', 'elo'],
]
const COLORS = ['#ec4899', '#0891b2', '#8b5cf6']

// Line chart in plain SVG. `invert` puts small values (better ranks) on top.
// A settings row. The choice is remembered in this browser.
function Options({ label, options, value, onChange }) {
  return (
    <div className="gr-tabs" role="group" aria-label={label}>
      <span>{label}</span>
      {options.map(([id, text]) => <button key={id} type="button" aria-pressed={id === value} onClick={() => onChange(id)}>{text}</button>)}
    </div>
  )
}

function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try { return localStorage.getItem(key) ?? initial } catch { return initial }
  })
  return [value, next => {
    setValue(next)
    try { localStorage.setItem(key, next) } catch { /* storage blocked */ }
  }]
}

function Chart({ title, labels: allLabels, series: allSeries, invert, ranges, id, t }) {
  const [range, setRange] = useSaved(`gr-${id}-range`, 'all')
  const [view, setView] = useSaved(`gr-${id}-view`, 'line')
  const [scale, setScale] = useSaved(`gr-${id}-scale`, 'fit')
  const [hidden, setHidden] = useState([])
  const count = range === 'all' ? allLabels.length : Number(range)
  const labels = allLabels.slice(-count)
  const series = allSeries.map((s, n) => ({ ...s, color: COLORS[n], values: s.values.slice(-count) })).filter(s => !hidden.includes(s.name))
  const toggle = name => setHidden(h => h.includes(name) ? h.filter(x => x !== name) : h.length < allSeries.length - 1 ? [...h, name] : h)
  const values = series.flatMap(s => s.values).filter(v => v != null)
  if (!values.length) return <p className="gr-note">{t('graph.empty')}</p>
  const min = scale === 'zero' && !invert ? 0 : Math.min(...values), max = Math.max(...values)
  const x = i => labels.length < 2 ? 300 : 10 + (i * 580) / (labels.length - 1)
  const y = v => {
    const share = max === min ? 0.5 : (v - min) / (max - min)
    return 10 + (invert ? share : 1 - share) * 180
  }
  return (
    <figure>
      <Options label={t('graph.range')} value={range} onChange={setRange} options={[...ranges, ['all', t('graph.all')]]} />
      <Options label={t('graph.view')} value={view} onChange={setView} options={['line', 'area', 'table'].map(v => [v, t(`graph.view.${v}`)])} />
      {view !== 'table' && !invert && <Options label={t('graph.scale')} value={scale} onChange={setScale} options={[['fit', t('graph.fit')], ['zero', t('graph.zero')]]} />}
      {view === 'table' ? (
        <div className="gr-table" tabIndex={0}>
          <table>
            <thead><tr><th />{series.map(s => <th key={s.name}>{s.name}</th>)}</tr></thead>
            <tbody>{labels.map((label, i) => <tr key={label}><th>{label}</th>{series.map(s => <td key={s.name}>{s.values[i]?.toLocaleString() ?? '—'}</td>)}</tr>).reverse()}</tbody>
          </table>
        </div>
      ) : (
        <>
          <div className="gr-scale"><span>{(invert ? min : max).toLocaleString()}</span></div>
          <svg viewBox="0 0 600 200" role="img" aria-label={title}>
            {[10, 55, 100, 145, 190].map(v => <line key={v} x1="0" x2="600" y1={v} y2={v} className="gr-grid" />)}
            {series.map(s => {
              const points = s.values.map((v, i) => v == null ? null : [x(i), y(v), v, labels[i]]).filter(Boolean)
              const line = points.map(p => `${p[0]},${p[1]}`).join(' ')
              return (
                <g key={s.name} fill={s.color} stroke={s.color}>
                  {view === 'area' && points.length > 1 && <polygon stroke="none" opacity="0.15" points={`${points[0][0]},190 ${line} ${points.at(-1)[0]},190`} />}
                  <polyline fill="none" strokeWidth="2.5" strokeLinejoin="round" points={line} />
                  {points.map(p => <circle key={p[3]} cx={p[0]} cy={p[1]} r="3.5"><title>{`${s.name}, ${p[3]}: ${p[2]}`}</title></circle>)}
                </g>
              )
            })}
          </svg>
          <div className="gr-scale"><span>{(invert ? max : min).toLocaleString()}</span></div>
          <div className="gr-scale"><span>{labels[0]}</span><span>{labels.at(-1)}</span></div>
        </>
      )}
      <figcaption>
        {allSeries.map((s, n) => {
          const shown = s.values.slice(-count).filter(v => v != null)
          const change = shown.length > 1 ? shown.at(-1) - shown[0] : null
          return (
            <button key={s.name} type="button" aria-pressed={!hidden.includes(s.name)} onClick={() => toggle(s.name)} style={{ '--c': COLORS[n] }}>
              {s.name}: <b>{shown.at(-1)?.toLocaleString() ?? '—'}</b>
              {change !== null && <small className="gr-note"> ({change > 0 ? '+' : ''}{Number(change.toFixed(2)).toLocaleString()})</small>}
            </button>
          )
        })}
      </figcaption>
    </figure>
  )
}

export function StatGraphs({ t }) {
  const [active, setActive] = useState(0)
  const [source, key, invert] = METRICS[active]
  const name = t(`metric.${source}.${key}`)
  const days = history.filter(e => e[source]?.[key] != null)
  return (
    <section className="gr" aria-label={t('graph.title')}>
      <h2>{t('graph.title')}</h2>
      <div className="gr-grid2">
        <div className="gr-card">
          <h3>{t('graph.chess')}</h3>
          <p className="gr-note">Chess.com{chess.length > 0 && ` · ${t('graph.updated')}: ${chess.at(-1).month}`}</p>
          <Chart id="chess" ranges={[['3', t('graph.months', { n: 3 })], ['6', t('graph.months', { n: 6 })], ['12', t('graph.year')]]} t={t} title={t('graph.chess')} labels={chess.map(m => m.month)}
            series={[['Bullet', 'bullet'], ['Blitz', 'blitz'], ['Rapid', 'rapid']].map(([n, k]) => ({ name: n, values: chess.map(m => m[k] ?? null) }))} />
        </div>
        <div className="gr-card">
          <h3>{t('graph.daily')}</h3>
          <div className="gr-tabs">{METRICS.map(([from, what], i) => <button key={from + what} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{t(`metric.${from}.${what}`)}</button>)}</div>
          <p className="gr-note">
            {days.length > 0 && `${t('graph.updated')}: ${days.at(-1).date}`}{invert && ` · ${t('graph.lower')}`}
            {days.length === 1 && ` · ${t('graph.collecting')}`}
          </p>
          <Chart id="daily" ranges={['7', '30', '90'].map(n => [n, t('graph.days', { n })])} t={t} title={name} invert={invert} labels={days.map(d => d.date)} series={[{ name, values: days.map(d => d[source][key]) }]} />
        </div>
        <ChessResults />
      </div>
    </section>
  )
}
