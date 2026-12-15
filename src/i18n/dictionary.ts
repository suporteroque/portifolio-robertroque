import type { pt } from '@/i18n/pt'

type DeepString<T> = { [K in keyof T]: T[K] extends string ? string : DeepString<T[K]> }

/** Formato obrigatório de todos os idiomas: derivado do dicionário em português. */
export type Dictionary = DeepString<typeof pt>
