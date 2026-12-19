// Generates the original cover art in client/public/art/*.svg.
// Run: node scripts/generate-art.mjs
// Want real screenshots or official art instead? Drop a PNG/JPG next to these files
// and point `imageUrl` in client/src/data/projects.json at it.
import { mkdirSync, writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const OUT = join(dirname(fileURLToPath(import.meta.url)), '../client/public/art')
mkdirSync(OUT, { recursive: true })

const W = 600, H = 340
const INK = '#0b0912'
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))
const mix = (a, b, t) => {
  const [x, y] = [hex(a), hex(b)]
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('')
}
function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Shared frame: dark gradient tinted by the accent, soft glow, faint grid, stars
function frame(id, c, body) {
  const r = rng(id.length * 977 + id.charCodeAt(0))
  const stars = Array.from({ length: 26 }, () =>
    `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * H).toFixed(0)}" r="${(r() * 1.6 + 0.4).toFixed(1)}" fill="#fff" opacity="${(r() * 0.5 + 0.15).toFixed(2)}"/>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${id} artwork">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(c, INK, 0.82)}"/><stop offset="1" stop-color="${mix(c, INK, 0.45)}"/></linearGradient>
<radialGradient id="glow" cx="0.5" cy="0.5" r="0.6"><stop offset="0" stop-color="${c}" stop-opacity="0.45"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>
<pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#fff" stroke-opacity="0.045"/></pattern>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#grid)"/>
<ellipse cx="300" cy="170" rx="300" ry="190" fill="url(#glow)"/>${stars}
${body}
</svg>`
}

const ring = (x, y, r, c, w = 4, o = 1, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}" ${extra}/>`
const poly = (pts, fill, o = 1) => `<polygon points="${pts}" fill="${fill}" opacity="${o}"/>`
const line = (x1, y1, x2, y2, c, w = 3, o = 1) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" opacity="${o}" stroke-linecap="round"/>`
const rect = (x, y, w, h, fill, o = 1, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" opacity="${o}"/>`

function cube(x, y, s, c) {
  const top = mix(c, '#ffffff', 0.25), left = mix(c, INK, 0.45), right = mix(c, INK, 0.15)
  return poly(`${x},${y} ${x + s},${y + s / 2} ${x},${y + s} ${x - s},${y + s / 2}`, top) +
    poly(`${x - s},${y + s / 2} ${x},${y + s} ${x},${y + 2 * s} ${x - s},${y + 1.5 * s}`, left) +
    poly(`${x},${y + s} ${x + s},${y + s / 2} ${x + s},${y + 1.5 * s} ${x},${y + 2 * s}`, right)
}
function hexagon(cx, cy, r, fill, o, stroke) {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = Math.PI / 3 * i + Math.PI / 6
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  return `<polygon points="${pts}" fill="${fill}" fill-opacity="${o}" stroke="${stroke}" stroke-width="2" stroke-opacity="0.7"/>`
}

const ART = {}

// ---------- Games ----------
ART.osu = ['#FF66AA', c => `
<path d="M40 270 Q150 80 250 230 T520 90" fill="none" stroke="${c}" stroke-width="46" stroke-linecap="round" opacity="0.22"/>
<path d="M40 270 Q150 80 250 230 T520 90" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0.5" stroke-dasharray="2 12"/>
${ring(300, 170, 150, '#fff', 3, 0.45)}${ring(300, 170, 92, c, 8)}${ring(300, 170, 80, '#fff', 3, 0.7)}
<circle cx="300" cy="170" r="70" fill="${c}" opacity="0.35"/>
<text x="300" y="196" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="78" fill="#fff">1</text>
${ring(110, 90, 34, c, 5, 0.8)}${ring(500, 260, 26, c, 4, 0.7)}${ring(520, 70, 18, '#fff', 3, 0.5)}`]

ART.valorant = ['#FF4655', c => `
${poly('0,340 230,0 310,0 80,340', c, 0.28)}${poly('600,0 370,340 290,340 520,0', c, 0.18)}
${poly('150,60 300,290 450,60 400,60 300,230 200,60', '#fff', 0.92)}
${ring(300, 170, 46, '#fff', 3, 0.85)}${ring(300, 170, 4, c, 8)}
${line(300, 96, 300, 138, '#fff', 4)}${line(300, 202, 300, 244, '#fff', 4)}${line(226, 170, 268, 170, '#fff', 4)}${line(332, 170, 374, 170, '#fff', 4)}`]

ART.fortnite = ['#00D4FF', c => `
${ring(430, 120, 150, '#a78bfa', 4, 0.5, 'stroke-dasharray="14 10"')}${ring(430, 120, 90, '#a78bfa', 2, 0.35)}
<circle cx="430" cy="120" r="46" fill="${c}" opacity="0.35"/>
${[0, 1, 2, 3, 4, 5].map(i => rect(60 + i * 62, 270 - i * 34, 62, 120 + i * 34, mix(c, INK, 0.25 + i * 0.07), 0.95)).join('')}
${[0, 1, 2, 3, 4, 5].map(i => rect(60 + i * 62, 270 - i * 34, 62, 8, '#fff', 0.8)).join('')}
${poly('250,30 262,58 292,60 268,78 277,108 250,90 223,108 232,78 208,60 238,58', '#fff', 0.9)}`]

ART.draftout = ['#22D3EE', c => {
  const filled = { 0: 1, 4: 2, 6: 1, 8: 1, 12: 3, 16: 2, 18: 2, 20: 1, 24: 2 }
  let g = ''
  for (let i = 0; i < 25; i++) {
    const x = 178 + (i % 5) * 50, y = 22 + Math.floor(i / 5) * 60 - (Math.floor(i / 5) * 10)
    const f = filled[i]
    g += rect(x, y, 44, 44, f === 3 ? '#fff' : f === 2 ? '#f472b6' : f === 1 ? c : '#ffffff', f ? 0.95 : 0.08, 6)
  }
  return `${g}${ring(300, 170, 150, c, 2, 0.35)}`
}]

ART.minecraft = ['#84CC16', c => {
  const heights = [[3, 2, 1], [2, 2, 0], [1, 0, 1]]
  const cells = []
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < heights[i][j]; k++) cells.push([i, j, k])
  cells.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]) || a[2] - b[2])
  const s = 40
  return `<g transform="translate(0 62)">${cells.map(([i, j, k]) => cube(300 + (i - j) * s, 60 + (i + j) * s / 2 - k * s, s, (i + j + k) % 3 === 0 ? mix(c, '#8b5a2b', 0.55) : c)).join('')}</g>`
}]

ART.genshin = ['#4A90D9', c => {
  const star = (r1, r2, n) => Array.from({ length: n * 2 }, (_, i) => {
    const a = Math.PI / n * i - Math.PI / 2, r = i % 2 ? r2 : r1
    return `${(300 + r * Math.cos(a)).toFixed(1)},${(170 + r * Math.sin(a)).toFixed(1)}`
  }).join(' ')
  const el = ['#4ade80', '#38bdf8', '#f87171', '#a78bfa', '#67e8f9', '#fbbf24', '#d6d3d1']
  return `${ring(300, 170, 150, '#fff', 2, 0.35)}${ring(300, 170, 112, c, 3, 0.7)}
${poly(star(140, 32, 4), c, 0.35)}${poly(star(100, 26, 8), '#fff', 0.85)}${poly(star(36, 14, 4), c)}
${el.map((col, i) => { const a = Math.PI * 2 / 7 * i - Math.PI / 2; return `<circle cx="${(300 + 150 * Math.cos(a)).toFixed(1)}" cy="${(170 + 150 * Math.sin(a)).toFixed(1)}" r="11" fill="${col}"/>` }).join('')}`
}]

ART.hsr = ['#A78BFA', c => `
${line(0, 340, 285, 135, '#fff', 4, 0.8)}${line(600, 340, 315, 135, '#fff', 4, 0.8)}
${[150, 190, 235, 285].map((y, i) => line(300 - (y - 130) * 0.85 - 6, y, 300 + (y - 130) * 0.85 + 6, y, c, 5 - i * 0.6, 0.9)).join('')}
<circle cx="450" cy="86" r="42" fill="${c}" opacity="0.9"/><ellipse cx="450" cy="86" rx="82" ry="16" fill="none" stroke="#fff" stroke-width="4" transform="rotate(-18 450 86)" opacity="0.85"/>
${ring(150, 80, 20, '#fff', 2, 0.4)}${poly('300,40 308,62 330,64 313,78 318,100 300,88 282,100 287,78 270,64 292,62', '#fff', 0.9)}`]

ART.zzz = ['#F59E0B', c => `
${rect(120, 50, 360, 240, '#000', 0.55, 26)}${ring(300, 170, 0.1, c)}
<rect x="120" y="50" width="360" height="240" rx="26" fill="none" stroke="${c}" stroke-width="5"/>
${Array.from({ length: 24 }, (_, i) => rect(124, 56 + i * 10, 352, 2, '#fff', 0.06)).join('')}
${rect(140, 110, 120, 18, '#22d3ee', 0.6)}${rect(350, 200, 110, 14, '#f472b6', 0.6)}${rect(180, 238, 160, 10, c, 0.7)}
${poly('262,120 262,220 350,170', '#fff', 0.95)}${poly('252,120 252,220 340,170', c, 0.5)}
${rect(250, 296, 100, 8, c, 0.7, 4)}`]

ART.arknights = ['#10B981', c => {
  let g = ''
  const r = 34, dx = r * 1.732, dy = r * 1.5
  for (let row = -1; row < 7; row++) for (let col = -1; col < 11; col++) {
    const cx = col * dx + (row % 2 ? dx / 2 : 0), cy = row * dy + 20
    const dist = Math.hypot(cx - 300, cy - 170)
    g += hexagon(cx, cy, r - 3, c, dist < 80 ? 0.55 : dist < 170 ? 0.14 : 0.05, c)
  }
  return `${g}${poly('300,95 360,215 240,215', '#fff', 0.95)}${poly('300,130 332,194 268,194', c, 0.9)}${ring(300, 170, 150, '#fff', 2, 0.3, 'stroke-dasharray="4 8"')}`
}]

ART['clash-royale'] = ['#3B82F6', c => `
${line(120, 60, 480, 290, '#fff', 14, 0.35)}${line(480, 60, 120, 290, '#fff', 14, 0.35)}
${poly('170,230 140,110 230,160 300,80 370,160 460,110 430,230', '#fbbf24')}
${rect(170, 230, 260, 34, '#f59e0b', 1, 6)}
${[[140, 110], [300, 80], [460, 110]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#fff"/>`).join('')}
${[220, 300, 380].map(x => `<circle cx="${x}" cy="247" r="8" fill="${c}"/>`).join('')}`]

ART['clash-of-clans'] = ['#F97316', c => `
${[110, 440].map(x => rect(x, 120, 50, 160, mix(c, INK, 0.35)) + [0, 1, 2].map(i => rect(x + i * 19, 100, 12, 24, mix(c, INK, 0.35))).join('')).join('')}
<path d="M300 40 L450 80 V180 Q450 260 300 310 Q150 260 150 180 V80 Z" fill="${c}"/>
<path d="M300 40 L450 80 V180 Q450 260 300 310 Q150 260 150 180 V80 Z" fill="none" stroke="#fff" stroke-width="6" opacity="0.85"/>
<path d="M300 70 L420 100 V180 Q420 240 300 282" fill="none" stroke="#fff" stroke-width="3" opacity="0.35"/>
${poly('300,110 318,160 372,162 330,194 345,246 300,216 255,246 270,194 228,162 282,160', '#fff', 0.95)}`]

ART.chess = ['#D4AF37', c => {
  let sq = ''
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) sq += rect(i * 32 - 128, j * 32 - 128, 32, 32, (i + j) % 2 ? c : '#fff', (i + j) % 2 ? 0.75 : 0.18)
  return `<g transform="translate(300 262) scale(1 0.5) rotate(45)">${sq}</g>
${rect(250, 238, 100, 18, c, 1, 4)}${rect(262, 130, 76, 112, mix(c, '#fff', 0.15), 1, 6)}${rect(244, 108, 112, 28, c, 1, 4)}
${[246, 286, 326].map(x => rect(x, 72, 28, 44, c, 1, 3)).join('')}${rect(278, 160, 44, 8, INK, 0.25)}`
}]

ART.youtube = ['#FF0000', c => `
${Array.from({ length: 40 }, (_, i) => { const h = 20 + Math.abs(Math.sin(i * 0.7) * 70) + (i % 5) * 6; return rect(30 + i * 14, 320 - h, 8, h, '#fff', 0.12, 3) }).join('')}
${rect(150, 70, 300, 190, c, 1, 44)}${rect(150, 70, 300, 190, '#fff', 0.08, 44)}
${poly('262,110 262,220 360,165', '#fff')}`]

// ---------- Projects ----------
const DEV = '#6C8CFF'
ART['portfolio-v2'] = [DEV, c => `
${rect(60, 40, 480, 260, '#000', 0.5, 14)}<rect x="60" y="40" width="480" height="260" rx="14" fill="none" stroke="${c}" stroke-width="3"/>
${rect(60, 40, 480, 32, c, 0.25, 14)}${['#ff5f57', '#febc2e', '#28c840'].map((col, i) => `<circle cx="${84 + i * 20}" cy="56" r="6" fill="${col}"/>`).join('')}
${[130, 100, 72, 46, 22].map((r, i) => ring(380, 190, r, i % 2 ? '#FF66AA' : c, 3, 0.35 + i * 0.13)).join('')}
${rect(86, 100, 130, 14, '#fff', 0.9, 4)}${rect(86, 126, 100, 8, '#fff', 0.4, 4)}${rect(86, 144, 114, 8, '#fff', 0.4, 4)}${rect(86, 190, 80, 26, c, 1, 4)}${rect(176, 190, 80, 26, '#fff', 0.2, 4)}`]

ART['personal-discord-bot'] = ['#7C8CFF', c => `
${rect(60, 50, 270, 70, '#fff', 0.14, 18)}${rect(80, 72, 170, 10, '#fff', 0.6, 5)}${rect(80, 92, 110, 10, '#fff', 0.35, 5)}
${rect(250, 140, 290, 70, c, 0.8, 18)}${rect(272, 162, 180, 10, '#fff', 0.85, 5)}${rect(272, 182, 120, 10, '#fff', 0.5, 5)}
${rect(60, 230, 230, 60, '#fff', 0.14, 18)}${rect(80, 250, 140, 10, '#fff', 0.6, 5)}
${line(445, 30, 445, 48, '#fff', 4)}<circle cx="445" cy="26" r="7" fill="#FF66AA"/>${rect(405, 48, 80, 62, '#fff', 0.95, 16)}<circle cx="428" cy="76" r="8" fill="${INK}"/><circle cx="462" cy="76" r="8" fill="${INK}"/>${rect(430, 94, 30, 5, INK, 0.7, 2)}`]

ART['sql-database'] = ['#38BDF8', c => {
  const table = (x, y, name) => `${rect(x, y, 150, 100, '#000', 0.5, 8)}<rect x="${x}" y="${y}" width="150" height="100" rx="8" fill="none" stroke="${c}" stroke-width="2.5"/>${rect(x, y, 150, 26, c, 0.6, 8)}${rect(x + 12, y + 9, 60, 8, '#fff', 0.9, 3)}${[0, 1, 2].map(i => rect(x + 12, y + 40 + i * 18, 126, 8, '#fff', 0.25 - i * 0.05, 3)).join('')}`
  return `${line(205, 110, 300, 170, c, 3, 0.8)}${line(395, 110, 300, 170, c, 3, 0.8)}${line(300, 170, 300, 240, c, 3, 0.8)}
${table(40, 50)}${table(410, 50)}${table(225, 238)}
<ellipse cx="300" cy="140" rx="46" ry="14" fill="${c}"/><rect x="254" y="140" width="92" height="56" fill="${mix(c, INK, 0.3)}"/><ellipse cx="300" cy="196" rx="46" ry="14" fill="${mix(c, INK, 0.3)}"/><ellipse cx="300" cy="140" rx="46" ry="14" fill="${c}"/><ellipse cx="300" cy="168" rx="46" ry="14" fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="2"/>`
}]

ART['static-portfolio'] = ['#F97316', c => `
<text x="130" y="222" text-anchor="middle" font-family="Consolas, Menlo, monospace" font-weight="700" font-size="190" fill="${c}">&lt;</text>
<text x="470" y="222" text-anchor="middle" font-family="Consolas, Menlo, monospace" font-weight="700" font-size="190" fill="${c}">&gt;</text>
<text x="300" y="215" text-anchor="middle" font-family="Consolas, Menlo, monospace" font-weight="700" font-size="150" fill="#fff" opacity="0.92">/</text>
<text x="300" y="296" text-anchor="middle" font-family="Consolas, Menlo, monospace" font-size="22" fill="#fff" opacity="0.5">HTML + CSS</text>`]

// ---------- Timeline ----------
ART.bangkok = ['#F59E0B', c => `
${ring(430, 80, 38, '#fde68a', 0, 0)}<circle cx="470" cy="80" r="40" fill="#fde68a" opacity="0.9"/>
${poly('300,40 318,120 340,170 330,170 345,230 255,230 270,170 260,170 282,120', c)}${poly('300,40 306,78 294,78', '#fff', 0.9)}
${poly('150,230 150,170 175,140 200,170 200,230', mix(c, INK, 0.4))}${poly('395,230 395,150 430,120 465,150 465,230', mix(c, INK, 0.4))}
${rect(0, 230, 600, 110, INK, 0.85)}${line(0, 230, 600, 230, c, 3, 0.8)}`]

ART.school = ['#22C55E', c => `
<path d="M300 90 Q210 70 120 90 V250 Q210 230 300 250 Z" fill="#fff" opacity="0.92"/>
<path d="M300 90 Q390 70 480 90 V250 Q390 230 300 250 Z" fill="#fff" opacity="0.78"/>
${[120, 150, 180].map(y => line(150, y, 270, y - 4, c, 4, 0.6) + line(330, y - 4, 450, y, c, 4, 0.6)).join('')}
${line(300, 90, 300, 250, c, 3, 0.8)}${rect(432, 36, 16, 120, '#fbbf24', 1, 3)}${poly('432,156 448,156 440,180', '#fde68a')}`]

ART.controller = ['#A78BFA', c => `
<path d="M150 120 Q300 60 450 120 Q520 150 500 250 Q480 300 430 270 L380 230 H220 L170 270 Q120 300 100 250 Q80 150 150 120Z" fill="${c}"/>
<path d="M150 120 Q300 60 450 120 Q520 150 500 250 Q480 300 430 270 L380 230 H220 L170 270 Q120 300 100 250 Q80 150 150 120Z" fill="none" stroke="#fff" stroke-opacity="0.8" stroke-width="5"/>
${rect(168, 150, 70, 20, '#fff', 0.95, 4)}${rect(193, 125, 20, 70, '#fff', 0.95, 4)}
<circle cx="410" cy="140" r="14" fill="#f472b6"/><circle cx="448" cy="170" r="14" fill="#38bdf8"/><circle cx="410" cy="200" r="14" fill="#4ade80"/><circle cx="372" cy="170" r="14" fill="#fbbf24"/>
${ring(262, 205, 18, '#fff', 4, 0.8)}${ring(340, 205, 18, '#fff', 4, 0.8)}`]

ART.saigon = ['#EF4444', c => {
  const bld = (x, w, h, o) => rect(x, 300 - h, w, h, mix(c, INK, 0.55), o) + Array.from({ length: Math.floor(h / 22) }, (_, i) => rect(x + 6, 300 - h + 10 + i * 22, w - 12, 4, '#fde68a', 0.5)).join('')
  return `<circle cx="470" cy="90" r="44" fill="#fde68a" opacity="0.85"/>
${bld(40, 60, 120, 1)}${bld(110, 50, 170, 1)}${bld(420, 55, 150, 1)}${bld(490, 70, 110, 1)}
${poly('300,20 322,70 322,300 278,300 278,70', mix(c, INK, 0.25))}${poly('300,6 302,30 298,30', '#fff')}
${Array.from({ length: 11 }, (_, i) => rect(284, 90 + i * 18, 32, 4, '#fde68a', 0.8)).join('')}
${bld(205, 55, 130, 1)}${bld(340, 55, 100, 1)}${rect(0, 300, 600, 40, INK, 0.9)}${line(0, 300, 600, 300, c, 3, 0.8)}`
}]

ART.cap = ['#D4AF37', c => `
${poly('300,70 520,150 300,230 80,150', c)}${poly('190,190 190,250 300,290 410,250 410,190 300,230', mix(c, INK, 0.35))}
${line(480, 165, 480, 260, '#fff', 5, 0.9)}<circle cx="480" cy="268" r="12" fill="#fff"/>
${ring(300, 150, 0.1, c)}${poly('300,100 316,140 360,142 326,168 338,210 300,186 262,210 274,168 240,142 284,140', '#fff', 0.55)}`]


// ---------- Case studies ----------
ART['pet-clinic'] = ['#14B8A6', c => `
${rect(70, 50, 270, 240, '#000', 0.45, 14)}<rect x="70" y="50" width="270" height="240" rx="14" fill="none" stroke="${c}" stroke-width="3"/>
${[0, 1, 2, 3].map(i => `${rect(100, 85 + i * 50, 26, 26, i === 2 ? '#f87171' : c, 0.9, 6)}${rect(142, 92 + i * 50, 150 - (i % 2) * 30, 10, '#fff', 0.55, 4)}`).join('')}
<path d="M106 98 l8 9 l14 -16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.95"/>
<circle cx="440" cy="190" r="64" fill="${c}" opacity="0.9"/>
${[[400, 140], [440, 122], [480, 140], [504, 176]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="19" fill="#fff" opacity="0.95"/>`).join('')}
<path d="M404 214 Q440 160 480 214 Q490 250 440 250 Q394 250 404 214Z" fill="#fff"/>`]

ART['ci-pipeline'] = ['#6366F1', c => {
  const labels = ['build', 'test', 'dock', 'ship']
  return `${line(60, 170, 540, 170, c, 4, 0.7)}${labels.map((l, i) => {
    const x = 50 + i * 140
    return `${rect(x, 120, 100, 100, i === 3 ? c : '#000', i === 3 ? 0.95 : 0.55, 18)}<rect x="${x}" y="120" width="100" height="100" rx="18" fill="none" stroke="${c}" stroke-width="3"/>
<text x="${x + 50}" y="177" text-anchor="middle" font-family="Consolas, Menlo, monospace" font-weight="700" font-size="22" fill="#fff">${l}</text>${i < 3 ? poly(`${x + 118},158 ${x + 138},170 ${x + 118},182`, '#fff', 0.9) : ''}`
  }).join('')}${[0, 1, 2].map(i => `<circle cx="${50 + i * 140 + 50}" cy="96" r="8" fill="#4ade80"/>`).join('')}<circle cx="520" cy="96" r="8" fill="#fbbf24"/>`
}]

ART.rentxe = ['#EC4899', c => `
<path d="M90 230 L120 160 Q130 140 160 140 H360 Q390 140 410 165 L450 200 Q500 205 500 235 V250 H90Z" fill="${c}"/>
<path d="M150 150 H350 Q372 150 388 170 L415 200 H130Z" fill="#fff" opacity="0.85"/>${rect(255, 150, 6, 50, c, 1)}
${[160, 420].map(x => `<circle cx="${x}" cy="252" r="38" fill="${INK}"/><circle cx="${x}" cy="252" r="38" fill="none" stroke="#fff" stroke-width="5" opacity="0.8"/><circle cx="${x}" cy="252" r="12" fill="#fff" opacity="0.8"/>`).join('')}
${ring(520, 70, 22, '#fde68a', 8)}${rect(536, 82, 64, 8, '#fde68a', 1, 3).replace('<rect', '<rect transform="rotate(35 520 70)"')}`]

for (const [id, [color, draw]] of Object.entries(ART)) {
  writeFileSync(join(OUT, `${id}.svg`), frame(id, color, draw(color)))
}
console.log(`Wrote ${Object.keys(ART).length} images to ${OUT}`)
