import { createSimulation, type StepDef } from '@/demos/shared/simulation'

const defs: StepDef[] = [{ durationMs: 1000 }, { durationMs: 1000, failFirstAttempt: true }, { durationMs: 500 }]
const sim = createSimulation(defs)

function run(ticks: number, state = sim.reducer(sim.initialState, { type: 'start' })) {
  let s = state
  for (let i = 0; i < ticks; i++) s = sim.reducer(s, { type: 'tick', dtMs: 100 })
  return s
}

describe('createSimulation', () => {
  it('só avança quando está em execução', () => {
    expect(sim.reducer(sim.initialState, { type: 'tick', dtMs: 100 })).toBe(sim.initialState)
  })

  it('conclui as etapas, registra a nova tentativa e termina em 100%', () => {
    const end = run(40)
    expect(end.status).toBe('done')
    expect(end.completed).toBe(3)
    expect(end.retries).toBe(1)
    expect(sim.overallProgress(end)).toBe(1)
    expect(end.logs.map((l) => l.kind)).toEqual([
      'start', 'stepStart', 'stepOk', 'stepStart', 'retry', 'stepOk', 'stepStart', 'stepOk', 'done',
    ])
  })

  it('pausa sem avançar e retoma de onde parou', () => {
    const paused = sim.reducer(run(5), { type: 'pause' })
    const stillPaused = sim.reducer(paused, { type: 'tick', dtMs: 100 })
    expect(stillPaused.elapsedMs).toBe(paused.elapsedMs)
    const resumed = sim.reducer(paused, { type: 'resume' })
    expect(resumed.status).toBe('running')
    expect(resumed.stepProgress).toBeCloseTo(0.5)
  })

  it('reinicia para o estado inicial', () => {
    expect(sim.reducer(run(40), { type: 'reset' })).toEqual(sim.initialState)
  })
})
