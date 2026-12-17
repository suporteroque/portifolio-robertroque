import { ArrowRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ScreenMock } from '@/components/projects/ScreenMock'
import { Badge } from '@/components/ui/Badge'
import { ButtonLink } from '@/components/ui/Button'
import { useI18n } from '@/hooks/useI18n'
import type { Project } from '@/types/project'

export function ProjectCard({ project, headingLevel = 3 }: { project: Project; headingLevel?: 2 | 3 }) {
  const { locale, t } = useI18n()
  const Heading = headingLevel === 2 ? 'h2' : 'h3'
  const title = project.title[locale]
  const capture = project.captures?.[0]
  const cover = project.screens[0]
  const demo = project.demos?.[0]
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/70 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/10 dark:border-white/10 dark:bg-white/3 dark:hover:border-cyan-400/40">
      {cover && (
        <div className="border-b border-slate-200 bg-slate-100 p-3 dark:border-white/10 dark:bg-slate-950/40">
          {capture ? (
            <Link
              to={`/projetos/${project.slug}`}
              aria-label={`${t.detail.gallery}: ${title}`}
              className="block overflow-hidden rounded-xl bg-white shadow-sm"
            >
              <img
                src={capture.src}
                alt={capture.alt[locale]}
                loading="lazy"
                className="aspect-[2/1] w-full object-contain transition-transform duration-300 motion-safe:hover:scale-[1.02]"
              />
            </Link>
          ) : <ScreenMock screen={cover} compact />}
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-xs tracking-wide text-cyan-700 uppercase dark:text-cyan-300">{project.categoryLabel[locale]}</p>
          <Badge>{capture ? t.detail.captures : t.projectCard.conceptual}</Badge>
        </div>
        <Heading className="mt-3 text-lg font-semibold">{title}</Heading>
        <p className="mt-2 flex-1 text-sm text-slate-600 dark:text-slate-400">{project.summary[locale]}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.detail.technologies}>
          {project.technologies.map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink to={`/projetos/${project.slug}`} variant="secondary" aria-label={`${t.projectCard.viewDetails}: ${title}`}>
            {t.projectCard.viewDetails}
            <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
          {demo && (
            <ButtonLink to={`/demo/${demo}`} aria-label={`${t.projectCard.exploreDemo}: ${title}`}>
              <Play size={16} aria-hidden="true" />
              {t.projectCard.exploreDemo}
            </ButtonLink>
          )}
        </div>
      </div>
    </article>
  )
}
