import { generateRawRows, normalizeName, parseDate, parseValue, runPipeline } from '@/demos/etl/pipeline'

const raw = generateRawRows()

describe('parsers', () => {
  it('normaliza nomes', () => {
    expect(normalizeName('  ITEM   exemplo 03 ')).toBe('Item Exemplo 03')
  })
  it('converte valores com vírgula e rejeita texto', () => {
    expect(parseValue('128,50')).toEqual({ value: 128.5, converted: true })
    expect(parseValue('abc')).toBeNull()
    expect(parseValue('')).toBeNull()
  })
  it('converte datas DD/MM/AAAA e rejeita datas impossíveis', () => {
    expect(parseDate('05/03/2025')).toEqual({ iso: '2025-03-05', converted: true })
    expect(parseDate('2025-03-05')).toEqual({ iso: '2025-03-05', converted: false })
    expect(parseDate('31/02/2025')).toBeNull()
  })
})

describe('runPipeline', () => {
  it('conta cada linha em exatamente uma categoria e fecha o relatório', () => {
    const { rows, report } = runPipeline(raw, { removeDuplicates: true, rejectInvalidDates: true })
    expect(report.total).toBe(raw.length)
    expect(report.valid + report.rejected).toBe(report.total)
    expect(rows.filter((r) => r.status === 'rejected')).toHaveLength(report.rejected)
    expect(report.quality).toBe(Math.round((report.valid / report.total) * 100))
  })

  it('rejeita nome vazio, valor inválido, data inválida e duplicidade conforme as regras', () => {
    const strict = runPipeline(raw, { removeDuplicates: true, rejectInvalidDates: true }).report
    const lenient = runPipeline(raw, { removeDuplicates: false, rejectInvalidDates: false }).report
    expect(strict.rejected).toBe(7) // 1 nome vazio + 3 valores inválidos + 2 datas inválidas + 1 duplicada
    expect(lenient.rejected).toBe(4) // apenas nome vazio e valores inválidos
    expect(lenient.valid).toBeGreaterThan(strict.valid)
    expect(strict.duplicates).toBe(1)
  })

  it('mantém apenas linhas limpas e tipadas', () => {
    const { rows } = runPipeline(raw, { removeDuplicates: true, rejectInvalidDates: true })
    for (const r of rows.filter((x) => x.clean)) {
      expect(r.clean!.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
      expect(Number.isFinite(r.clean!.value)).toBe(true)
      expect(r.clean!.name).toBe(r.clean!.name.trim())
    }
  })
})
