export interface RawRow {
  id: string
  name: string
  value: string
  date: string
}

export type IssueKey = 'emptyName' | 'invalidValue' | 'invalidDate' | 'duplicate'
export type FixKey = 'nameFormat' | 'valueFormat' | 'dateFormat' | 'dateMissing'

export interface CleanRow {
  id: number
  name: string
  value: number
  date: string | null
}

export interface PipelineOptions {
  removeDuplicates: boolean
  rejectInvalidDates: boolean
}

export interface RowResult {
  raw: RawRow
  status: 'ok' | 'corrected' | 'rejected'
  issues: IssueKey[]
  fixes: FixKey[]
  clean: CleanRow | null
}

export interface Report {
  total: number
  valid: number
  corrected: number
  rejected: number
  duplicates: number
  /** Percentual de linhas aproveitadas (0 a 100). */
  quality: number
}

/** 26 linhas 100% sintéticas, com problemas de qualidade inseridos de propósito. */
export function generateRawRows(): RawRow[] {
  const rows: RawRow[] = []
  for (let i = 1; i <= 24; i++) {
    const idx = String(i).padStart(2, '0')
    const day = String((i % 28) + 1).padStart(2, '0')
    const row: RawRow = { id: String(i), name: `Item Exemplo ${idx}`, value: String(100 + i * 7), date: `2025-03-${day}` }
    if (i % 3 === 0) row.name = `  ITEM EXEMPLO ${idx} `
    if (i % 4 === 0) row.value = `${row.value},50`
    if (i % 5 === 0) row.date = `${day}/03/2025`
    if (i === 9) row.name = ''
    if (i === 6 || i === 15) row.value = 'abc'
    if (i === 11 || i === 20) row.date = '31/02/2025'
    rows.push(row)
  }
  rows.push({ id: '4', name: 'Item Exemplo 04', value: '128', date: '2025-03-05' })
  rows.push({ id: '25', name: 'item exemplo 25', value: '', date: '2025-03-26' })
  return rows
}

function isRealDate(y: number, m: number, d: number): boolean {
  const date = new Date(Date.UTC(y, m - 1, d))
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d
}

/** Aceita AAAA-MM-DD ou DD/MM/AAAA; devolve ISO e se houve conversão, ou null se inválida. */
export function parseDate(raw: string): { iso: string; converted: boolean } | null {
  const text = raw.trim()
  let m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text)
  if (m && isRealDate(+m[1], +m[2], +m[3])) return { iso: text, converted: false }
  m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text)
  if (m && isRealDate(+m[3], +m[2], +m[1])) return { iso: `${m[3]}-${m[2]}-${m[1]}`, converted: true }
  return null
}

export function normalizeName(raw: string): string {
  return raw
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .replace(/(^|\s)\S/g, (c) => c.toUpperCase())
}

export function parseValue(raw: string): { value: number; converted: boolean } | null {
  const text = raw.trim()
  if (!/^\d+([.,]\d+)?$/.test(text)) return null
  return { value: Number(text.replace(',', '.')), converted: text.includes(',') }
}

export function runPipeline(rows: RawRow[], options: PipelineOptions): { rows: RowResult[]; report: Report } {
  const seen = new Set<string>()
  const results: RowResult[] = rows.map((raw) => {
    const issues: IssueKey[] = []
    const fixes: FixKey[] = []
    let reject = false

    const name = normalizeName(raw.name)
    if (!name) {
      issues.push('emptyName')
      reject = true
    } else if (name !== raw.name) fixes.push('nameFormat')

    const value = parseValue(raw.value)
    if (!value) {
      issues.push('invalidValue')
      reject = true
    } else if (value.converted) fixes.push('valueFormat')

    const date = parseDate(raw.date)
    let isoDate: string | null = null
    if (!date) {
      issues.push('invalidDate')
      if (options.rejectInvalidDates) reject = true
      else fixes.push('dateMissing')
    } else {
      isoDate = date.iso
      if (date.converted) fixes.push('dateFormat')
    }

    if (seen.has(raw.id)) {
      issues.push('duplicate')
      if (options.removeDuplicates) reject = true
    }
    seen.add(raw.id)

    if (reject || !value) return { raw, status: 'rejected', issues, fixes: [], clean: null }
    return {
      raw,
      status: fixes.length ? 'corrected' : 'ok',
      issues,
      fixes,
      clean: { id: Number(raw.id), name, value: value.value, date: isoDate },
    }
  })

  const valid = results.filter((r) => r.clean).length
  const report: Report = {
    total: rows.length,
    valid,
    corrected: results.filter((r) => r.status === 'corrected').length,
    rejected: rows.length - valid,
    duplicates: results.filter((r) => r.issues.includes('duplicate')).length,
    quality: rows.length ? Math.round((valid / rows.length) * 100) : 0,
  }
  return { rows: results, report }
}
