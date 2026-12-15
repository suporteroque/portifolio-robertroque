import { generateSales } from '@/demos/dashboard/data'
import {
  byLine,
  computeKpis,
  hasPreviousPeriod,
  monthlySeries,
  selectRecords,
  sortRecords,
  variation,
  type DashboardFilters,
  type Period,
} from '@/demos/dashboard/logic'

const all = generateSales()

describe('dados do dashboard', () => {
  it('são determinísticos', () => {
    expect(generateSales()).toEqual(all)
    expect(all).toHaveLength(240)
  })
})

describe('consistência dos indicadores', () => {
  const cases: DashboardFilters[] = [
    { period: 3, line: 'all' },
    { period: 6, line: 'b' },
    { period: 12, line: 'all' },
    { period: 12, line: 'd' },
  ]
  it.each(cases)('total = soma mensal = soma por linha (%o)', (filters) => {
    const records = selectRecords(all, filters)
    const { total, count } = computeKpis(records)
    expect(monthlySeries(records, filters.period).reduce((s, m) => s + m.total, 0)).toBe(total)
    expect(byLine(records).reduce((s, r) => s + r.total, 0)).toBe(total)
    expect(count).toBe(records.length)
    const shares = byLine(records).reduce((s, r) => s + r.share, 0)
    if (total) expect(shares).toBeCloseTo(1)
  })

  it('o período de 12 meses contém exatamente os períodos de 6 e o anterior', () => {
    const current = selectRecords(all, { period: 6, line: 'all' }).length
    const previous = selectRecords(all, { period: 6, line: 'all' }, 1).length
    expect(current + previous).toBe(all.length)
  })

  it('filtrar por linha nunca excede o total geral', () => {
    const general = computeKpis(selectRecords(all, { period: 12, line: 'all' })).total
    const parts = (['a', 'b', 'c', 'd'] as const).map((line) => computeKpis(selectRecords(all, { period: 12, line })).total)
    expect(parts.reduce((a, b) => a + b, 0)).toBe(general)
  })
})

describe('variação e ordenação', () => {
  it('calcula variação e trata ausência de base', () => {
    expect(variation(150, 100)).toBeCloseTo(0.5)
    expect(variation(50, 0)).toBeNull()
    expect(variation(50, null)).toBeNull()
  })
  it('só há período anterior quando cabe no ano', () => {
    expect(([3, 6, 12] as Period[]).map(hasPreviousPeriod)).toEqual([true, true, false])
  })
  it('ordena por valor e por data', () => {
    const sorted = sortRecords(all, 'value', 'desc')
    expect(sorted[0].value).toBeGreaterThanOrEqual(sorted[1].value)
    const byDate = sortRecords(all, 'date', 'asc')
    expect(byDate[0].date <= byDate[1].date).toBe(true)
  })
})
