import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

// WCAG AA contrast for the design tokens in src/index.css, in both themes.
// jsdom cannot compute real colors, so axe's color-contrast rule is off there and this test covers it.
const css = readFileSync(fileURLToPath(new URL('../index.css', import.meta.url)), 'utf8')
const block = start => css.slice(css.indexOf(start), css.indexOf('}', css.indexOf(start)))
const tokens = b => Object.fromEntries([...b.matchAll(/--([a-z-]+):\s*(#[0-9A-Fa-f]{6})/g)].map(m => [m[1], m[2]]))
const light = tokens(block(':root {'))
const dark = { ...light, ...tokens(block('html.dark {')) }

const lum = hex => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

// [foreground token, background token] pairs the site actually uses for text.
const PAIRS = [
  ['text-primary', 'bg'], ['text-primary', 'bg-raised'],
  ['text-secondary', 'bg'], ['text-secondary', 'bg-raised'],
  ['text-muted', 'bg'], ['text-muted', 'bg-raised'],
  ['accent-dev', 'bg'], ['accent-dev', 'bg-raised'],
  ['on-accent', 'accent-dev'], ['on-accent', 'accent-game'],
  ['accent-game', 'bg'], ['accent-game', 'accent-game-bg'],
  ['game-title', 'accent-game-bg'], ['game-text', 'accent-game-bg'],
  ['game-label', 'accent-game-bg'], ['game-muted', 'accent-game-bg'],
  ['game-label', 'bg'], ['game-muted', 'bg'],
]

describe.each([['light', light], ['dark', dark]])('%s theme contrast', (_name, theme) => {
  it.each(PAIRS)('%s on %s is at least 4.5:1', (fg, bg) => {
    expect(ratio(theme[fg], theme[bg])).toBeGreaterThanOrEqual(4.5)
  })
})
