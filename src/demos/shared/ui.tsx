import type { ReactNode } from 'react'
import { toneClass, type Tone } from '@/demos/shared/styles'

export function KpiCard({ label, value, hint, trend }: { label: string; value: string; hint?: string; trend?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 dark:border-white/10 dark:bg-white/3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight">{value}</p>
      <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
        {trend}
        {hint && <span>{hint}</span>}
      </div>
    </div>
  )
}

export function StatusPill({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${toneClass[tone]}`}>{children}</span>
}

export function ProgressBar({ value, label }: { value: number; label: string }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100)
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-slate-500">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10"
      >
        <div className="h-full rounded-full bg-linear-to-r from-cyan-400 to-violet-500 transition-[width] duration-150" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
