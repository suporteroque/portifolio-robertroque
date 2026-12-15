import { Play, RotateCcw } from 'lucide-react'
import { useEffect, useMemo, useReducer, useRef, useState, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { etlStrings, fixLabel, issueLabel, type EtlStrings } from '@/demos/etl/strings'
import { generateRawRows, runPipeline, type PipelineOptions, type RowResult } from '@/demos/etl/pipeline'
import { createSimulation, type LogEntry, type StepDef } from '@/demos/shared/simulation'
import { panelClass, thClass, tdClass, type Tone } from '@/demos/shared/styles'
import { KpiCard, ProgressBar, StatusPill } from '@/demos/shared/ui'
import { useI18n } from '@/hooks/useI18n'
import { useTicker } from '@/hooks/useTicker'

const PHASES: StepDef[] = [{ durationMs: 1400 }, { durationMs: 2200 }, { durationMs: 2200 }, { durationMs: 1200 }]
const RAW_ROWS = generateRawRows()
const sim = createSimulation(PHASES)

function Pills({ labels, tone }: { labels: string[]; tone: Tone }) {
  return (
    <span className="flex flex-wrap gap-1">
      {labels.map((l) => (
        <StatusPill key={l} tone={tone}>{l}</StatusPill>
      ))}
    </span>
  )
}

function Table({ caption, label, headers, children }: { caption: string; label: string; headers: string[]; children: ReactNode }) {
  return (
    // Tabela rolável: o wrapper precisa ser focável para quem navega por teclado
    <div
      role="region"
      tabIndex={0}
      aria-label={label}
      className="max-h-96 overflow-auto rounded-xl border border-slate-200 dark:border-white/10"
    >
      <table className="w-full min-w-96 border-collapse">
        <caption className="sr-only">{caption}</caption>
        <thead className="sticky top-0 bg-slate-100 dark:bg-slate-900">
          <tr>{headers.map((h) => <th key={h} scope="col" className={thClass}>{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-white/10">{children}</tbody>
      </table>
    </div>
  )
}

function formatLog(entry: LogEntry, t: EtlStrings, counts: number[]): string {
  const phase = t.phases[entry.step] ?? ''
  switch (entry.kind) {
    case 'start': return t.logStart
    case 'stepStart': return t.logStepStart.replace('{phase}', phase)
    case 'stepOk': return [t.logOk0, t.logOk1, t.logOk2, t.logOk3][entry.step].replace('{n}', String(counts[entry.step]))
    case 'done': return t.logDone
    default: return ''
  }
}

export default function EtlDemo() {
  const { locale } = useI18n()
  const t = etlStrings[locale]
  const bcp = locale === 'pt' ? 'pt-BR' : 'en-US'
  const nf = useMemo(() => new Intl.NumberFormat(bcp, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), [bcp])

  const [options, setOptions] = useState<PipelineOptions>({ removeDuplicates: true, rejectInvalidDates: true })
  const [state, dispatch] = useReducer(sim.reducer, sim.initialState)
  const logRef = useRef<HTMLDivElement>(null)
  useTicker(state.status === 'running', (dtMs) => dispatch({ type: 'tick', dtMs }))

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [state.logs.length])

  const { rows, report } = useMemo(() => runPipeline(RAW_ROWS, options), [options])
  const counts = [report.total, rows.filter((r) => r.issues.length > 0).length, report.corrected, report.valid]
  const idle = state.status === 'idle'
  const afterExtract = state.completed >= 1
  const afterValidate = state.completed >= 2
  const afterTransform = state.completed >= 3
  const rowClass = (r: RowResult) =>
    !afterValidate || r.issues.length === 0 ? '' : r.status === 'rejected' ? 'bg-rose-500/10' : 'bg-amber-500/10'

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-400">{t.intro}</p>

      <div className="grid gap-6 lg:grid-cols-2">
        <fieldset className={panelClass} disabled={!idle}>
          <legend className="px-1 font-semibold">{t.optionsTitle}</legend>
          <label className="mt-3 flex items-start gap-3 text-sm">
            <input type="checkbox" className="mt-1" checked={options.removeDuplicates} onChange={(e) => setOptions((o) => ({ ...o, removeDuplicates: e.target.checked }))} />
            {t.optDuplicates}
          </label>
          <label className="mt-3 flex items-start gap-3 text-sm">
            <input type="checkbox" className="mt-1" checked={options.rejectInvalidDates} onChange={(e) => setOptions((o) => ({ ...o, rejectInvalidDates: e.target.checked }))} />
            {t.optDates}
          </label>
          <div className="mt-5 flex gap-3">
            <Button disabled={!idle} onClick={() => dispatch({ type: 'start' })}>
              <Play size={16} aria-hidden="true" />
              {t.start}
            </Button>
          </div>
        </fieldset>

        <section className={panelClass} aria-labelledby="etl-phases">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id="etl-phases" className="font-semibold">{t.phasesTitle}</h2>
            <Button variant="ghost" disabled={idle} onClick={() => dispatch({ type: 'reset' })}>
              <RotateCcw size={16} aria-hidden="true" />
              {t.restart}
            </Button>
          </div>
          <ProgressBar value={sim.overallProgress(state)} label={t.progress} />
          <ol className="mt-4 space-y-2">
            {t.phases.map((name, i) => {
              const done = i < state.completed
              const active = !done && i === state.stepIndex && state.status === 'running'
              return (
                <li key={name} className="flex items-center justify-between text-sm">
                  <span>{i + 1}. {name}</span>
                  <StatusPill tone={done ? 'success' : active ? 'info' : 'neutral'}>{done ? t.stDone : active ? t.stActive : t.stPending}</StatusPill>
                </li>
              )
            })}
          </ol>
        </section>
      </div>

      <section className={panelClass} aria-labelledby="etl-log">
        <h2 id="etl-log" className="mb-3 font-semibold">{t.logTitle}</h2>
        <div ref={logRef} role="log" tabIndex={0} aria-label={t.logTitle} className="h-36 overflow-y-auto rounded-xl bg-slate-950 p-4 font-mono text-xs leading-6">
          {state.logs.length === 0 ? (
            <p className="text-slate-400">{t.logEmpty}</p>
          ) : (
            state.logs.map((e) => (
              <p key={e.id} className={e.kind === 'stepOk' || e.kind === 'done' ? 'text-emerald-300' : 'text-slate-300'}>
                <span className="text-slate-400">[{(e.atMs / 1000).toFixed(1)}s]</span> {formatLog(e, t, counts)}
              </p>
            ))
          )}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={panelClass} aria-labelledby="etl-before">
          <h2 id="etl-before" className="mb-3 font-semibold">{t.beforeTitle}</h2>
          {afterExtract ? (
            <Table caption={t.beforeTitle} label={t.tableLabel.replace('{name}', t.beforeTitle)} headers={[t.colId, t.colName, t.colValue, t.colDate, t.colNotes]}>
              {rows.map((r, i) => (
                <tr key={i} className={rowClass(r)}>
                  <td className={`${tdClass} font-mono text-xs`}>{r.raw.id}</td>
                  <td className={`${tdClass} whitespace-pre`}>{r.raw.name || <em className="text-slate-500">{t.empty}</em>}</td>
                  <td className={tdClass}>{r.raw.value || <em className="text-slate-500">{t.empty}</em>}</td>
                  <td className={tdClass}>{r.raw.date}</td>
                  <td className={tdClass}>{afterValidate && <Pills tone={r.status === 'rejected' ? 'danger' : 'warning'} labels={r.issues.map((k) => issueLabel(t, k))} />}</td>
                </tr>
              ))}
            </Table>
          ) : (
            <p className="text-sm text-slate-500">{t.beforeHint}</p>
          )}
        </section>

        <section className={panelClass} aria-labelledby="etl-after">
          <h2 id="etl-after" className="mb-3 font-semibold">{t.afterTitle}</h2>
          {afterTransform ? (
            <Table caption={t.afterTitle} label={t.tableLabel.replace('{name}', t.afterTitle)} headers={[t.colId, t.colName, t.colValue, t.colDate, t.colNotes]}>
              {rows.map((r, i) =>
                r.clean ? (
                  <tr key={i} className={r.status === 'corrected' ? 'bg-cyan-500/10' : ''}>
                    <td className={`${tdClass} font-mono text-xs`}>{r.clean.id}</td>
                    <td className={tdClass}>{r.clean.name}</td>
                    <td className={tdClass}>{nf.format(r.clean.value)}</td>
                    <td className={tdClass}>{r.clean.date ?? '—'}</td>
                    <td className={tdClass}>{r.fixes.length ? <Pills tone="info" labels={r.fixes.map((k) => fixLabel(t, k))} /> : <StatusPill tone="success">{t.ok}</StatusPill>}</td>
                  </tr>
                ) : null,
              )}
            </Table>
          ) : (
            <p className="text-sm text-slate-500">{t.afterHint}</p>
          )}
        </section>
      </div>

      {afterTransform && report.rejected > 0 && (
        <section className={panelClass} aria-labelledby="etl-rejected">
          <h2 id="etl-rejected" className="mb-3 font-semibold">{t.rejectedTitle}</h2>
          <ul className="space-y-2 text-sm">
            {rows.filter((r) => r.status === 'rejected').map((r, i) => (
              <li key={i} className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs">#{r.raw.id}</span>
                <Pills tone="danger" labels={r.issues.map((k) => issueLabel(t, k))} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {state.status === 'done' && (
        <section aria-labelledby="etl-report">
          <h2 id="etl-report" className="mb-3 font-semibold">{t.reportTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            <KpiCard label={t.rTotal} value={String(report.total)} />
            <KpiCard label={t.rValid} value={String(report.valid)} />
            <KpiCard label={t.rCorrected} value={String(report.corrected)} />
            <KpiCard label={t.rRejected} value={String(report.rejected)} />
            <KpiCard label={t.rDuplicates} value={String(report.duplicates)} />
            <KpiCard label={t.rQuality} value={`${report.quality}%`} />
          </div>
        </section>
      )}
    </div>
  )
}
