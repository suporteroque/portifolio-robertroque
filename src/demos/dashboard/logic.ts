import { LINES, type LineId, type SaleRecord } from '@/demos/dashboard/data'

export const PERIODS = [3, 6, 12] as const
export type Period = (typeof PERIODS)[number]

export interface DashboardFilters {
  period: Period
  line: LineId | 'all'
}

/** Janela de meses: offset 0 = período atual; offset 1 = período imediatamente anterior (mesmo tamanho). */
export function selectRecords(all: SaleRecord[], { period, line }: DashboardFilters, offset: 0 | 1 = 0): SaleRecord[] {
  const end = 12 - period * offset
  const start = end - period
  return all.filter((r) => r.month > start && r.month <= end && (line === 'all' || r.line === line))
}

export function hasPreviousPeriod(period: Period): boolean {
  return period * 2 <= 12
}

export interface Kpis {
  total: number
  count: number
  average: number
  units: number
  top: { line: LineId; share: number } | null
}

/** Única fonte dos indicadores: KPIs, gráficos e tabela derivam da mesma lista filtrada. */
export function computeKpis(records: SaleRecord[]): Kpis {
  const total = records.reduce((s, r) => s + r.value, 0)
  const count = records.length
  const rows = byLine(records)
  return {
    total,
    count,
    average: count ? total / count : 0,
    units: records.reduce((s, r) => s + r.units, 0),
    top: rows[0] ? { line: rows[0].line, share: rows[0].share } : null,
  }
}

export function variation(current: number, previous: number | null): number | null {
  if (previous === null || previous === 0) return null
  return (current - previous) / previous
}

export function monthlySeries(records: SaleRecord[], period: Period): { month: number; total: number }[] {
  return Array.from({ length: period }, (_, i) => {
    const month = 12 - period + 1 + i
    return { month, total: records.filter((r) => r.month === month).reduce((s, r) => s + r.value, 0) }
  })
}

export function byLine(records: SaleRecord[]): { line: LineId; total: number; share: number }[] {
  const grand = records.reduce((s, r) => s + r.value, 0)
  return LINES.map((line) => {
    const total = records.filter((r) => r.line === line).reduce((s, r) => s + r.value, 0)
    return { line, total, share: grand ? total / grand : 0 }
  })
    .filter((row) => row.total > 0)
    .sort((a, b) => b.total - a.total)
}

export type SortKey = 'date' | 'value'
export type SortDir = 'asc' | 'desc'

export function sortRecords(records: SaleRecord[], key: SortKey, dir: SortDir): SaleRecord[] {
  const sign = dir === 'asc' ? 1 : -1
  return [...records].sort((a, b) => {
    const cmp = key === 'date' ? a.date.localeCompare(b.date) : a.value - b.value
    return (cmp || a.id - b.id) * sign
  })
}
