import type { Localized } from '@/types/content'

/** Atalho para textos bilíngues. */
export const l = (pt: string, en: string): Localized => ({ pt, en })

export const ls = (pt: string[], en: string[]): Localized<string[]> => ({ pt, en })
