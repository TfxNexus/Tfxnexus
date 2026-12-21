import { createContext, useContext } from 'react'
import { translate } from './translate'

// The default value lets components render without a provider (for example in tests), in English.
export const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: (key, vars) => translate('en', key, vars),
})

export const useLanguage = () => useContext(LanguageContext)
