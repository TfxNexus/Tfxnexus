// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import en from './en'
import vi from './vi'
import { detectLanguage, translate } from './translate'
import { LanguageProvider } from './LanguageProvider'
import { useLanguage } from './context'

afterEach(() => { cleanup(); window.localStorage.clear() })

const placeholders = s => (s.match(/\{\w+\}/g) || []).sort().join()

describe('dictionaries', () => {
  it('have exactly the same keys', () => {
    expect(Object.keys(vi).sort()).toEqual(Object.keys(en).sort())
  })

  it('have no empty strings and the same {placeholders} in both languages', () => {
    for (const key of Object.keys(en)) {
      expect(en[key].length, key).toBeGreaterThan(0)
      expect(vi[key].length, key).toBeGreaterThan(0)
      expect(placeholders(vi[key]), key).toBe(placeholders(en[key]))
    }
  })
})

describe('translate and detectLanguage', () => {
  it('fills variables and falls back to English then the key', () => {
    expect(translate('vi', 'projects.items', { n: 3 })).toBe('3 mục')
    expect(translate('en', 'projects.items', { n: 3 })).toBe('3 items')
    expect(translate('fr', 'nav.home')).toBe('Home')
    expect(translate('en', 'no.such.key')).toBe('no.such.key')
  })

  it('prefers a saved choice, then a Vietnamese browser, then English', () => {
    const store = v => ({ getItem: () => v })
    expect(detectLanguage({ storage: store('en'), nav: { languages: ['vi-VN'] } })).toBe('en')
    expect(detectLanguage({ storage: store(null), nav: { languages: ['en-US', 'vi'] } })).toBe('vi')
    expect(detectLanguage({ storage: store('xx'), nav: { languages: ['en-US'] } })).toBe('en')
    expect(detectLanguage({ storage: { getItem: () => { throw new Error('blocked') } }, nav: { language: 'vi-VN' } })).toBe('vi')
  })
})

function Probe() {
  const { t, lang, setLang } = useLanguage()
  return <button onClick={() => setLang(lang === 'en' ? 'vi' : 'en')}>{t('nav.about')}</button>
}

describe('LanguageProvider', () => {
  it('switches text, sets <html lang> and remembers the choice', () => {
    render(<LanguageProvider><Probe /></LanguageProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'About' }))
    expect(screen.getByRole('button', { name: 'Giới thiệu' })).toBeTruthy()
    expect(document.documentElement.lang).toBe('vi')
    expect(window.localStorage.getItem('lang')).toBe('vi')
  })
})
