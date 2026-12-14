import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { LANGS, type Lang, type T } from './types'

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (text: T) => string
}

const LangContext = createContext<LangContextValue | null>(null)

const STORAGE_KEY = 'portfolio-lang'

const isLang = (value: string | null): value is Lang => LANGS.some((lang) => lang === value)

const readStoredLang = (): Lang => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return isLang(stored) ? stored : 'de'
  } catch {
    return 'de'
  }
}

export const LangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(readStoredLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Stockage bloqué : la langue reste simplement en mémoire
    }
  }, [lang])

  const t = (text: T) => text[lang]

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export const useLang = () => {
  const value = useContext(LangContext)
  if (!value) throw new Error('useLang must be used inside LangProvider')
  return value
}
