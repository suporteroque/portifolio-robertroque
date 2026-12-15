import { createRng, pick, randInt } from '@/utils/random'

export type LineId = 'a' | 'b' | 'c' | 'd'
export const LINES: LineId[] = ['a', 'b', 'c', 'd']

export interface SaleRecord {
  id: number
  date: string
  month: number
  line: LineId
  value: number
  units: number
}

/** 240 registros sintéticos (20 por mês) com leve tendência de crescimento; nenhum dado real. */
export function generateSales(seed = 7): SaleRecord[] {
  const rng = createRng(seed)
  const records: SaleRecord[] = []
  for (let month = 1; month <= 12; month++) {
    for (let n = 0; n < 20; n++) {
      const units = randInt(rng, 1, 40)
      const growth = 1 + month * 0.03
      records.push({
        id: records.length + 1,
        date: `2025-${String(month).padStart(2, '0')}-${String(randInt(rng, 1, 28)).padStart(2, '0')}`,
        month,
        line: pick(rng, LINES),
        value: Math.round(randInt(rng, 200, 1800) * growth),
        units,
      })
    }
  }
  return records
}
