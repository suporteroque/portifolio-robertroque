import { FilterChip } from '@/components/projects/FilterChip'
import { Button } from '@/components/ui/Button'
import { useI18n } from '@/hooks/useI18n'
import type { useProjectFilters } from '@/hooks/useProjectFilters'

type Filters = ReturnType<typeof useProjectFilters>

export function ProjectFilters({ filters }: { filters: Filters }) {
  const { locale, t } = useI18n()
  const { category, technology, categories, technologies, hasFilters, setCategory, setTechnology, clear } = filters

  return (
    <div role="group" aria-label={t.projects.filtersLabel} className="space-y-5">
      <div role="group" aria-labelledby="filter-category" className="flex flex-wrap items-center gap-2">
        <span id="filter-category" className="mr-2 font-mono text-xs tracking-wide text-slate-500 uppercase">
          {t.projects.category}
        </span>
        <FilterChip label={t.projects.all} selected={category === null} onClick={() => setCategory(null)} />
        {categories.map((c) => (
          <FilterChip
            key={c.category}
            label={c.categoryLabel[locale]}
            selected={category === c.category}
            onClick={() => setCategory(c.category)}
          />
        ))}
      </div>
      <div role="group" aria-labelledby="filter-technology" className="flex flex-wrap items-center gap-2">
        <span id="filter-technology" className="mr-2 font-mono text-xs tracking-wide text-slate-500 uppercase">
          {t.projects.technology}
        </span>
        <FilterChip label={t.projects.all} selected={technology === null} onClick={() => setTechnology(null)} />
        {technologies.map((tech) => (
          <FilterChip key={tech} label={tech} selected={technology === tech} onClick={() => setTechnology(tech)} />
        ))}
      </div>
      {hasFilters && (
        <Button variant="ghost" onClick={clear}>
          {t.projects.clearFilters}
        </Button>
      )}
    </div>
  )
}
