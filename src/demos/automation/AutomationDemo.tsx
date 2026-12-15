import { Pause, Play, RotateCcw } from 'lucide-react'
import { useEffect, useReducer, useRef } from 'react'
import { automationStrings, type AutomationStrings } from '@/demos/automation/strings'
import { createSimulation, type LogEntry, type StepDef } from '@/demos/shared/simulation'
import { panelClass, type Tone } from '@/demos/shared/styles'
import { KpiCard, ProgressBar, StatusPill } from '@/demos/shared/ui'
import { Button } from '@/components/ui/Button'
import { useI18n } from '@/hooks/useI18n'
import { useTicker } from '@/hooks/useTicker'

const STEP_DEFS: StepDef[] = [
  { durationMs: 1200 },
  { durationMs: 1500 },
  { durationMs: 2200, failFirstAttempt: true },
  { durationMs: 1400 },
  { durationMs: 1600 },
  { durationMs: 900 },
]
const PROCESSED_RECORDS = 120
const sim = createSimulation(STEP_DEFS)

function formatLog(entry: LogEntry, t: AutomationStrings): string {
  const step = t.steps[entry.step] ?? ''
  switch (entry.kind) {
    case 'start': return t.logStart
    case 'stepStart': return t.logStepStart.replace('{step}', step)
    case 'stepOk': return t.logStepOk.replace('{step}', step)
    case 'retry': return t.logRetry.replace('{step}', step)
    case 'paused': return t.logPaused
    case 'resumed': return t.logResumed
    case 'done': return t.logDone
  }
}

const logTone: Record<LogEntry['kind'], string> = {
  start: 'text-cyan-300',
  stepStart: 'text-slate-300',
  stepOk: 'text-emerald-300',
  retry: 'text-amber-300',
  paused: 'text-slate-400',
  resumed: 'text-slate-400',
  done: 'text-emerald-300',
}

export default function AutomationDemo() {
  const { locale } = useI18n()
  const t = automationStrings[locale]
  const [state, dispatch] = useReducer(sim.reducer, sim.initialState)
  const logRef = useRef<HTMLDivElement>(null)

  useTicker(state.status === 'running', (dtMs) => dispatch({ type: 'tick', dtMs }))

  useEffect(() => {
    const el = logRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [state.logs.length])

  const statusText = { idle: t.statusIdle, running: t.statusRunning, paused: t.statusPaused, done: t.statusDone }[state.status]
  const statusTone: Tone = { idle: 'neutral', running: 'info', paused: 'warning', done: 'success' }[state.status] as Tone

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-400">{t.intro}</p>

      <div className="flex flex-wrap items-center gap-3">
        {state.status === 'idle' && (
          <Button onClick={() => dispatch({ type: 'start' })}>
            <Play size={16} aria-hidden="true" />
            {t.start}
          </Button>
        )}
        {state.status === 'running' && (
          <Button variant="secondary" onClick={() => dispatch({ type: 'pause' })}>
            <Pause size={16} aria-hidden="true" />
            {t.pause}
          </Button>
        )}
        {state.status === 'paused' && (
          <Button onClick={() => dispatch({ type: 'resume' })}>
            <Play size={16} aria-hidden="true" />
            {t.resume}
          </Button>
        )}
        <Button variant="ghost" disabled={state.status === 'idle'} onClick={() => dispatch({ type: 'reset' })}>
          <RotateCcw size={16} aria-hidden="true" />
          {t.restart}
        </Button>
        <p className="ml-auto flex items-center gap-2 text-sm" aria-live="polite">
          {t.statusLabel}: <StatusPill tone={statusTone}>{statusText}</StatusPill>
        </p>
      </div>

      <div className={panelClass}>
        <ProgressBar value={sim.overallProgress(state)} label={t.progress} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={panelClass} aria-labelledby="auto-steps">
          <h2 id="auto-steps" className="mb-4 font-semibold">{t.stepsTitle}</h2>
          <ol className="space-y-3">
            {STEP_DEFS.map((_, i) => {
              const done = i < state.completed
              const active = !done && i === state.stepIndex && (state.status === 'running' || state.status === 'paused')
              const retried = state.attempts[i] > 0
              return (
                <li key={i} className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className={`grid h-6 w-6 place-items-center rounded-full text-xs font-medium ${
                        done ? 'bg-emerald-500 text-white' : active ? 'bg-linear-to-br from-cyan-400 to-violet-500 text-slate-950' : 'bg-slate-300/60 text-slate-600 dark:bg-white/10 dark:text-slate-400'
                      }`}
                    >
                      {done ? '✓' : i + 1}
                    </span>
                    {t.steps[i]}
                  </span>
                  <span className="flex items-center gap-2">
                    {retried && <StatusPill tone="warning">{t.stepRetry}</StatusPill>}
                    <StatusPill tone={done ? 'success' : active ? 'info' : 'neutral'}>
                      {done ? t.stepDone : active ? t.stepActive : t.stepPending}
                    </StatusPill>
                  </span>
                </li>
              )
            })}
          </ol>
        </section>

        <section className={panelClass} aria-labelledby="auto-log">
          <h2 id="auto-log" className="mb-4 font-semibold">{t.logTitle}</h2>
          <div
            ref={logRef}
            role="log"
            tabIndex={0}
            aria-label={t.logTitle}
            className="h-64 overflow-y-auto rounded-xl bg-slate-950 p-4 font-mono text-xs leading-6"
          >
            {state.logs.length === 0 ? (
              <p className="text-slate-400">{t.logEmpty}</p>
            ) : (
              state.logs.map((entry) => (
                <p key={entry.id} className={logTone[entry.kind]}>
                  <span className="text-slate-400">[{(entry.atMs / 1000).toFixed(1)}s]</span> {formatLog(entry, t)}
                </p>
              ))
            )}
          </div>
        </section>
      </div>

      {state.status === 'done' && (
        <section aria-labelledby="auto-results">
          <h2 id="auto-results" className="mb-3 font-semibold">{t.resultsTitle}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <KpiCard label={t.rStepsOk} value={`${state.completed}/${STEP_DEFS.length}`} />
            <KpiCard label={t.rRetries} value={String(state.retries)} />
            <KpiCard label={t.rDuration} value={`${(state.elapsedMs / 1000).toFixed(1)}s`} />
            <KpiCard label={t.rItems} value={String(PROCESSED_RECORDS)} />
          </div>
        </section>
      )}
    </div>
  )
}
