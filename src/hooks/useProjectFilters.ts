import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { projects } from '@/data/projects'
import type { ProjectCategoryId } from '@/types/project'
import { filterProjects, listCategories, listTechnologies } from '@/utils/projects'

const CATEGORY_PARAM = 'categoria'
const TECHNOLOGY_PARAM = 'tecnologia'

const categories = listCategories(projects)
const technologies = listTechnologies(projects)

/** Filtros persistidos na URL (?categoria=&tecnologia=); valores desconhecidos são ignorados. */
export function useProjectFilters() {
  const [params, setParams] = useSearchParams()

  const rawCategory = params.get(CATEGORY_PARAM)
  const rawTechnology = params.get(TECHNOLOGY_PARAM)
  const category = (categories.find((c) => c.category === rawCategory)?.category ?? null) as ProjectCategoryId | null
  const technology = technologies.find((t) => t === rawTechnology) ?? null

  const update = useCallback(
    (key: string, value: string | null) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (value) next.set(key, value)
          else next.delete(key)
          return next
        },
        { replace: true },
      )
    },
    [setParams],
  )

  const filtered = useMemo(() => filterProjects(projects, { category, technology }), [category, technology])

  return {
    category,
    technology,
    categories,
    technologies,
    filtered,
    hasFilters: category !== null || technology !== null,
    setCategory: (value: string | null) => update(CATEGORY_PARAM, value),
    setTechnology: (value: string | null) => update(TECHNOLOGY_PARAM, value),
    clear: () => setParams({}, { replace: true }),
  }
}
