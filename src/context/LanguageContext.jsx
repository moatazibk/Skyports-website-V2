import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'skyports-lang'
const LanguageContext = createContext(null)

function readInitialLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'ar' ? 'ar' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readInitialLanguage)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // localStorage unavailable (private browsing) — language just won't persist
    }
  }, [lang])

  const toggleLanguage = () => setLang((current) => (current === 'ar' ? 'en' : 'ar'))

  return (
    <LanguageContext.Provider value={{ lang, isAr: lang === 'ar', toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider')
  return context
}

/** Renders `en` or `ar` text depending on the active language. */
export function T({ en, ar }) {
  const { isAr } = useLanguage()
  return isAr ? ar : en
}
