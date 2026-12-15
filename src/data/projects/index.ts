import { automationProject } from '@/data/projects/automation'
import { dashboardProject } from '@/data/projects/dashboard'
import { dataIntegrationProject } from '@/data/projects/dataIntegration'
import { managementProject } from '@/data/projects/management'
import type { Project } from '@/types/project'

export type { Project, ProjectCategoryId } from '@/types/project'

/** Projetos conceituais: descrições genéricas, sem funcionalidades ou resultados reais atribuídos. */
export const projects: Project[] = [managementProject, automationProject, dashboardProject, dataIntegrationProject]

export function findProject(slug: string | undefined): Project | undefined {
  return projects.find((p) => p.slug === slug)
}
