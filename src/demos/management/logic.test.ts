import { generateRecords } from '@/demos/management/data'
import {
  computeIndicators,
  filterRecords,
  paginate,
  projectNext,
  recordsReducer,
  validateInput,
  type RecordInput,
} from '@/demos/management/logic'

const valid: RecordInput = { name: 'Registro novo', owner: 'Responsável 1', category: 'alpha', status: 'active', value: '1.5', date: '2025-03-10' }

describe('dados sintéticos', () => {
  it('são determinísticos e não contêm dados reais', () => {
    expect(generateRecords()).toEqual(generateRecords())
    for (const r of generateRecords()) {
      expect(r.name).toMatch(/^Registro \d{3}$/)
      expect(r.owner).toMatch(/^Responsável \d$/)
    }
  })
})

describe('filtros e paginação', () => {
  const records = generateRecords()
  it('busca por nome ou responsável e combina filtros', () => {
    expect(filterRecords(records, { query: 'registro 012', status: 'all', category: 'all' }).map((r) => r.id)).toEqual([12])
    const active = filterRecords(records, { query: '', status: 'active', category: 'all' })
    expect(active.every((r) => r.status === 'active')).toBe(true)
  })
  it('pagina e limita a página fora do intervalo', () => {
    const p = paginate(records, 99, 8)
    expect(p.totalPages).toBe(6)
    expect(p.page).toBe(6)
    expect(paginate([], 1, 8)).toMatchObject({ totalPages: 1, page: 1, items: [] })
  })
})

describe('indicadores e projeção', () => {
  it('indicadores batem com a lista', () => {
    const records = generateRecords()
    const ind = computeIndicators(records)
    expect(ind.total).toBe(48)
    expect(ind.totalValue).toBe(records.reduce((s, r) => s + r.value, 0))
    expect(ind.active + ind.pending).toBeLessThanOrEqual(ind.total)
  })
  it('projeta pela média móvel de 3 períodos', () => {
    const mk = (date: string, value: number) => ({ ...generateRecords(1)[0], date, value })
    const p = projectNext([mk('2025-10-05', 100), mk('2025-11-05', 200), mk('2025-12-05', 300)], 2)
    expect(p).toEqual([
      { key: '2026-01', value: 200 },
      { key: '2026-02', value: (200 + 300 + 200) / 3 },
    ])
    expect(projectNext([])).toEqual([])
  })
})

describe('validação e CRUD', () => {
  it('valida os campos', () => {
    expect(validateInput(valid)).toEqual({})
    expect(validateInput({ ...valid, name: ' ab ', value: '-1', date: '2025-02-31', owner: '' })).toEqual({
      name: 'nameLength',
      value: 'valueInvalid',
      date: 'dateInvalid',
      owner: 'required',
    })
  })
  it('adiciona, atualiza e remove registros', () => {
    const base = generateRecords(3)
    const added = recordsReducer(base, { type: 'add', input: valid })
    expect(added[0]).toMatchObject({ id: 4, name: 'Registro novo', value: 1.5 })
    const updated = recordsReducer(added, { type: 'update', id: 4, input: { ...valid, name: 'Editado' } })
    expect(updated[0].name).toBe('Editado')
    expect(recordsReducer(updated, { type: 'remove', id: 4 })).toHaveLength(3)
  })
})
