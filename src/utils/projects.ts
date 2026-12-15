import type { Project, ProjectCategoryId } from '@/types/project'

export interface ProjectFilters {
  category: ProjectCategoryId | null
  technology: string | null
}

export function filterProjects(list: Project[], { category, technology }: ProjectFilters): Project[] {
  return list.filter(
    (p) => (!category || p.category === category) && (!technology || p.technologies.includes(technology)),
  )
}

export function listTechnologies(list: Project[]): string[] {
  return [...new Set(list.flatMap((p) => p.technologies))].sort((a, b) => a.localeCompare(b))
}

export function listCategories(list: Project[]): Pick<Project, 'category' | 'categoryLabel'>[] {
  const seen = new Map<ProjectCategoryId, Pick<Project, 'category' | 'categoryLabel'>>()
  for (const p of list) if (!seen.has(p.category)) seen.set(p.category, { category: p.category, categoryLabel: p.categoryLabel })
  return [...seen.values()]
}

export function formatCount(template: string, count: number): string {
  return template.replace('{count}', String(count))
}
