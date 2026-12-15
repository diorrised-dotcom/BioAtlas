import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { de } from './de'
import { en, type MessageKey } from './en'

export type Locale = 'en' | 'de'

const dictionaries: Record<Locale, Partial<Record<MessageKey, string>>> = { en, de }

interface I18n {
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: MessageKey) => string
}

const Ctx = createContext<I18n | null>(null)
const STORAGE_KEY = 'bioatlas.locale'

/**
 * Minimal message catalogue. Interface strings go through t(); missing
 * translations fall back to English. Page body copy is English-only in the
 * prototype and moves into the catalogue when a translation pass is funded.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() =>
    localStorage.getItem(STORAGE_KEY) === 'de' ? 'de' : 'en',
  )

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const setLocale = useCallback((l: Locale) => {
    localStorage.setItem(STORAGE_KEY, l)
    setLocaleState(l)
  }, [])

  const value = useMemo<I18n>(
    () => ({ locale, setLocale, t: (key) => dictionaries[locale][key] ?? en[key] }),
    [locale, setLocale],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useI18n() {
  const v = useContext(Ctx)
  if (!v) throw new Error('useI18n must be used inside I18nProvider')
  return v
}
