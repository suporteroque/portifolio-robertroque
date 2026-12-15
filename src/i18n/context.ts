import { createContext } from 'react'
import type { Dictionary } from '@/i18n/dictionary'
import type { Locale } from '@/types/site'

export interface I18nValue {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: Dictionary
}

export const I18nContext = createContext<I18nValue | null>(null)
