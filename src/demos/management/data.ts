import { CATEGORIES, STATUSES, type RecordItem } from '@/demos/management/logic'
import { createRng, pick, randInt } from '@/utils/random'

/** Registros 100% sintéticos, gerados por semente fixa; nenhum dado real. */
export function generateRecords(count = 48, seed = 2025): RecordItem[] {
  const rng = createRng(seed)
  return Array.from({ length: count }, (_, i) => {
    const month = randInt(rng, 1, 12)
    const day = randInt(rng, 1, 28)
    return {
      id: i + 1,
      name: `Registro ${String(i + 1).padStart(3, '0')}`,
      owner: `Responsável ${randInt(rng, 1, 6)}`,
      category: pick(rng, CATEGORIES),
      status: pick(rng, STATUSES),
      value: randInt(rng, 100, 5000),
      date: `2025-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    }
  })
}
