import { adminAutomation } from '@/data/projects/adminAutomation'
import { batchAdjustments } from '@/data/projects/batchAdjustments'
import { benefitLookup } from '@/data/projects/benefitLookup'
import { calculationApp } from '@/data/projects/calculationApp'
import { documentAutomation } from '@/data/projects/documentAutomation'
import { managementPlatform } from '@/data/projects/managementPlatform'
import { monthlyImport } from '@/data/projects/monthlyImport'
import { occurrencesExtractor } from '@/data/projects/occurrencesExtractor'
import { terminalExtraction } from '@/data/projects/terminalExtraction'
import type { Project } from '@/types/project'

export type { Project, ProjectCategoryId } from '@/types/project'

/**
 * Cases baseados em projetos reais, descritos de forma anonimizada: sem nomes de órgãos, sistemas internos,
 * dados, regras de negócio ou código institucional. As telas são recriadas com dados sintéticos.
 */
export const projects: Project[] = [
  adminAutomation,
  managementPlatform,
  terminalExtraction,
  benefitLookup,
  occurrencesExtractor,
  batchAdjustments,
  monthlyImport,
  calculationApp,
  documentAutomation,
]

/** Cases exibidos na Home. */
export const featuredSlugs = [adminAutomation.slug, managementPlatform.slug, terminalExtraction.slug, monthlyImport.slug]

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function projectsForDemo(demoSlug: string | undefined): Project[] {
  return projects.filter((p) => p.demos?.includes(demoSlug ?? ''))
}
