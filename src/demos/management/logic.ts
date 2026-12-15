export type Status = 'active' | 'pending' | 'done' | 'cancelled'
export type CategoryId = 'alpha' | 'beta' | 'gamma' | 'delta'

export const STATUSES: Status[] = ['active', 'pending', 'done', 'cancelled']
export const CATEGORIES: CategoryId[] = ['alpha', 'beta', 'gamma', 'delta']

export interface RecordItem {
  id: number
  name: string
  owner: string
  category: CategoryId
  status: Status
  value: number
  date: string
}

/** Entrada do formulário: tudo em texto até ser validado. */
export interface RecordInput {
  name: string
  owner: string
  category: CategoryId
  status: Status
  value: string
  date: string
}

export type ErrorKey = 'required' | 'nameLength' | 'valueInvalid' | 'dateInvalid'
export type InputErrors = Partial<Record<keyof RecordInput, ErrorKey>>

export interface RecordFilters {
  query: string
  status: Status | 'all'
  category: CategoryId | 'all'
}

export function filterRecords(records: RecordItem[], { query, status, category }: RecordFilters): RecordItem[] {
  const q = query.trim().toLowerCase()
  return records.filter(
    (r) =>
      (status === 'all' || r.status === status) &&
      (category === 'all' || r.category === category) &&
      (!q || r.name.toLowerCase().includes(q) || r.owner.toLowerCase().includes(q)),
  )
}

export function paginate<T>(items: T[], page: number, size: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / size))
  const current = Math.min(Math.max(1, page), totalPages)
  return { items: items.slice((current - 1) * size, current * size), page: current, totalPages, total: items.length }
}

export function computeIndicators(records: RecordItem[]) {
  const totalValue = records.reduce((sum, r) => sum + r.value, 0)
  return {
    total: records.length,
    active: records.filter((r) => r.status === 'active').length,
    pending: records.filter((r) => r.status === 'pending').length,
    totalValue,
    averageValue: records.length ? totalValue / records.length : 0,
  }
}

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
  const d = new Date(`${value}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === value
}

export function validateInput(input: RecordInput): InputErrors {
  const errors: InputErrors = {}
  const name = input.name.trim()
  if (!name) errors.name = 'required'
  else if (name.length < 3 || name.length > 60) errors.name = 'nameLength'
  if (!input.owner.trim()) errors.owner = 'required'
  const value = Number(input.value.replace(',', '.'))
  if (!input.value.trim()) errors.value = 'required'
  else if (!Number.isFinite(value) || value < 0) errors.value = 'valueInvalid'
  if (!input.date) errors.date = 'required'
  else if (!isValidIsoDate(input.date)) errors.date = 'dateInvalid'
  return errors
}

export function toRecord(input: RecordInput, id: number): RecordItem {
  return {
    id,
    name: input.name.trim(),
    owner: input.owner.trim(),
    category: input.category,
    status: input.status,
    value: Number(input.value.replace(',', '.')),
    date: input.date,
  }
}

export function toInput(record: RecordItem): RecordInput {
  return { ...record, value: String(record.value) }
}

function nextMonthKey(key: string, offset: number): string {
  const [y, m] = key.split('-').map(Number)
  const index = y * 12 + (m - 1) + offset
  return `${Math.floor(index / 12)}-${String((index % 12) + 1).padStart(2, '0')}`
}

/** Projeção ilustrativa: média móvel dos últimos 3 totais mensais, aplicada de forma recursiva. */
export function projectNext(records: RecordItem[], periods = 3): { key: string; value: number }[] {
  const totals = new Map<string, number>()
  for (const r of records) {
    const key = r.date.slice(0, 7)
    totals.set(key, (totals.get(key) ?? 0) + r.value)
  }
  const keys = [...totals.keys()].sort()
  if (keys.length === 0) return []
  const series = keys.map((k) => totals.get(k)!)
  const result: { key: string; value: number }[] = []
  for (let i = 1; i <= periods; i++) {
    const window = series.slice(-3)
    const value = window.reduce((a, b) => a + b, 0) / window.length
    series.push(value)
    result.push({ key: nextMonthKey(keys[keys.length - 1], i), value })
  }
  return result
}

export type RecordAction =
  | { type: 'add'; input: RecordInput }
  | { type: 'update'; id: number; input: RecordInput }
  | { type: 'remove'; id: number }
  | { type: 'reset'; records: RecordItem[] }

export function recordsReducer(state: RecordItem[], action: RecordAction): RecordItem[] {
  switch (action.type) {
    case 'add': {
      const id = state.reduce((max, r) => Math.max(max, r.id), 0) + 1
      return [toRecord(action.input, id), ...state]
    }
    case 'update':
      return state.map((r) => (r.id === action.id ? toRecord(action.input, r.id) : r))
    case 'remove':
      return state.filter((r) => r.id !== action.id)
    case 'reset':
      return action.records
  }
}
