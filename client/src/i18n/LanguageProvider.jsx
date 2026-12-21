import { useCallback, useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './context'
import { STORAGE_KEY, detectLanguage, translate } from './translate'

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => detectLanguage({ storage: window.localStorage, nav: window.navigator }))

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback(next => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be blocked. The choice still applies for this visit.
    }
  }, [])

  const value = useMemo(() => ({ lang, setLang, t: (key, vars) => translate(lang, key, vars) }), [lang, setLang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
