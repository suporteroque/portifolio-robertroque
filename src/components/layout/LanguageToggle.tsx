import { Languages } from 'lucide-react'
import { useI18n } from '@/hooks/useI18n'

export function LanguageToggle() {
  const { locale, setLocale, t } = useI18n()
  const next = locale === 'pt' ? 'en' : 'pt'
  const label = `${locale.toUpperCase()} – ${next === 'en' ? t.controls.switchToEnglish : t.controls.switchToPortuguese}`
  return (
    <button
      type="button"
      onClick={() => setLocale(next)}
      aria-label={label}
      title={label}
      className="flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 px-3 font-mono text-xs font-medium text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-white/15 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300"
    >
      <Languages size={16} aria-hidden="true" />
      <span aria-hidden="true">{locale.toUpperCase()}</span>
    </button>
  )
}
