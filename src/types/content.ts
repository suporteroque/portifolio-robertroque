import type { Locale } from '@/types/site'

export type Localized<T = string> = Record<Locale, T>
