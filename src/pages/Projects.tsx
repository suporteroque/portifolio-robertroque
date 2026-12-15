import { FolderSearch } from 'lucide-react'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { ProjectFilters } from '@/components/projects/ProjectFilters'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { useI18n } from '@/hooks/useI18n'
import { useProjectFilters } from '@/hooks/useProjectFilters'
import { formatCount } from '@/utils/projects'

export default function Projects() {
  const { t } = useI18n()
  const filters = useProjectFilters()
  const { filtered, clear } = filters
  const count = filtered.length
  const summary = count === 1 ? t.projects.resultsOne : formatCount(t.projects.resultsMany, count)

  return (
    <>
      <PageHeader title={t.projects.title} description={t.projects.subtitle} />
      <Container className="pb-20">
        <ProjectFilters filters={filters} />
        <p role="status" aria-live="polite" className="mt-6 mb-4 text-sm text-slate-600 dark:text-slate-400">
          {summary}
        </p>
        {count > 0 ? (
          <ul className="grid gap-6 md:grid-cols-2">
            {filtered.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} headingLevel={2} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-white/15">
            <FolderSearch size={32} aria-hidden="true" className="mx-auto text-slate-400" />
            <h2 className="mt-4 text-lg font-semibold">{t.projects.emptyTitle}</h2>
            <p className="mt-1 text-slate-600 dark:text-slate-400">{t.projects.emptyText}</p>
            <Button className="mt-6" onClick={clear}>
              {t.projects.clearFilters}
            </Button>
          </div>
        )}
      </Container>
    </>
  )
}
