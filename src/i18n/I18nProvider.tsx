import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { I18nContext, type I18nValue } from '@/i18n/context'
import { en } from '@/i18n/en'
import { pt } from '@/i18n/pt'
import type { Locale } from '@/types/site'

const STORAGE_KEY = 'locale'
const dictionaries = { pt, en }

function readStoredLocale(): Locale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored === 'en' || stored === 'pt' ? stored : 'pt'
  } catch {
    return 'pt'
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>(readStoredLocale)

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en'
    document.title = dictionaries[locale].meta.siteTitle
    try {
      localStorage.setItem(STORAGE_KEY, locale)
    } catch {
      /* armazenamento indisponível: a preferência vale apenas na sessão */
    }
  }, [locale])

  const value = useMemo<I18nValue>(() => ({ locale, setLocale, t: dictionaries[locale] }), [locale])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
