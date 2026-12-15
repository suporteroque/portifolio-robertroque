export interface StepDef {
  durationMs: number
  /** Simula uma falha na primeira tentativa, seguida de nova tentativa bem-sucedida. */
  failFirstAttempt?: boolean
}

export type RunStatus = 'idle' | 'running' | 'paused' | 'done'
export type LogKind = 'start' | 'stepStart' | 'stepOk' | 'retry' | 'paused' | 'resumed' | 'done'

export interface LogEntry {
  id: number
  atMs: number
  kind: LogKind
  step: number
}

export interface SimState {
  status: RunStatus
  stepIndex: number
  stepProgress: number
  completed: number
  attempts: number[]
  retries: number
  elapsedMs: number
  logs: LogEntry[]
}

export type SimAction =
  | { type: 'start' }
  | { type: 'pause' }
  | { type: 'resume' }
  | { type: 'tick'; dtMs: number }
  | { type: 'reset' }

function addLog(state: SimState, kind: LogKind, step: number): LogEntry[] {
  return [...state.logs, { id: state.logs.length, atMs: state.elapsedMs, kind, step }]
}

/** Máquina de estados pura para simulações em etapas (testável sem timers). */
export function createSimulation(defs: StepDef[]) {
  const initialState: SimState = {
    status: 'idle',
    stepIndex: 0,
    stepProgress: 0,
    completed: 0,
    attempts: defs.map(() => 0),
    retries: 0,
    elapsedMs: 0,
    logs: [],
  }

  function reducer(state: SimState, action: SimAction): SimState {
    switch (action.type) {
      case 'start': {
        if (state.status !== 'idle') return state
        const started: SimState = { ...state, status: 'running' }
        const withStart: SimState = { ...started, logs: addLog(started, 'start', 0) }
        return { ...withStart, logs: addLog(withStart, 'stepStart', 0) }
      }
      case 'pause':
        return state.status === 'running'
          ? { ...state, status: 'paused', logs: addLog(state, 'paused', state.stepIndex) }
          : state
      case 'resume':
        return state.status === 'paused'
          ? { ...state, status: 'running', logs: addLog(state, 'resumed', state.stepIndex) }
          : state
      case 'reset':
        return initialState
      case 'tick': {
        if (state.status !== 'running') return state
        const i = state.stepIndex
        const elapsedMs = state.elapsedMs + action.dtMs
        const progress = state.stepProgress + action.dtMs / defs[i].durationMs
        const base = { ...state, elapsedMs }
        if (progress < 1) return { ...base, stepProgress: progress }

        if (defs[i].failFirstAttempt && state.attempts[i] === 0) {
          const attempts = state.attempts.map((a, idx) => (idx === i ? a + 1 : a))
          return { ...base, attempts, retries: state.retries + 1, stepProgress: 0, logs: addLog(base, 'retry', i) }
        }

        const completed = state.completed + 1
        const withOk = { ...base, completed, logs: addLog(base, 'stepOk', i) }
        if (i + 1 < defs.length) {
          const next = { ...withOk, stepIndex: i + 1, stepProgress: 0 }
          return { ...next, logs: addLog(next, 'stepStart', i + 1) }
        }
        return { ...withOk, stepIndex: defs.length, stepProgress: 0, status: 'done', logs: addLog(withOk, 'done', i) }
      }
    }
  }

  function overallProgress(state: SimState): number {
    if (state.status === 'done') return 1
    return Math.min(1, (state.completed + state.stepProgress) / defs.length)
  }

  return { initialState, reducer, overallProgress }
}
