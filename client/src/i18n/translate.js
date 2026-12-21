import en from './en'
import vi from './vi'

export const LANGUAGES = ['en', 'vi']
export const dictionaries = { en, vi }
export const STORAGE_KEY = 'lang'

// Looks a key up in the chosen language, falls back to English, then to the key itself.
export function translate(lang, key, vars) {
  const raw = dictionaries[lang]?.[key] ?? en[key] ?? key
  return vars ? raw.replace(/\{(\w+)\}/g, (m, name) => (name in vars ? String(vars[name]) : m)) : raw
}

export function detectLanguage({ storage, nav } = {}) {
  try {
    const saved = storage?.getItem(STORAGE_KEY)
    if (LANGUAGES.includes(saved)) return saved
  } catch {
    // Storage can be blocked. Fall through to the browser language.
  }
  const prefs = nav?.languages?.length ? nav.languages : [nav?.language].filter(Boolean)
  return prefs.some(l => /^vi\b/i.test(l)) ? 'vi' : 'en'
}
