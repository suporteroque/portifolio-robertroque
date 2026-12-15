import { useContext } from 'react'
import { I18nContext, type I18nValue } from '@/i18n/context'

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n deve ser usado dentro de <I18nProvider>')
  return ctx
}
