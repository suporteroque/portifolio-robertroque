export const panelClass =
  'rounded-2xl border border-slate-200 bg-white/70 p-5 dark:border-white/10 dark:bg-white/3'

export const thClass = 'px-3 py-2.5 text-left font-mono text-xs font-medium tracking-wide text-slate-600 uppercase dark:text-slate-400'
export const tdClass = 'px-3 py-2.5 text-sm'
export const smallButton =
  'rounded-lg border border-slate-300 px-2.5 py-1 text-xs text-slate-700 transition hover:border-cyan-500 hover:text-cyan-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/15 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300'

export type Tone = 'neutral' | 'info' | 'success' | 'warning' | 'danger'

export const toneClass: Record<Tone, string> = {
  neutral: 'bg-slate-500/15 text-slate-700 dark:text-slate-300',
  info: 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300',
  success: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300',
  warning: 'bg-amber-500/20 text-amber-900 dark:text-amber-300',
  danger: 'bg-rose-500/15 text-rose-800 dark:text-rose-300',
}
