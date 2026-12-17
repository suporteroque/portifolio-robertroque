import { ArrowLeft, ArrowRight, Check, Play } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { CodeBlock } from '@/components/projects/CodeBlock'
import { ScreenGallery } from '@/components/projects/ScreenGallery'
import { Badge } from '@/components/ui/Badge'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { findProject, projects } from '@/data/projects'
import { demoRegistry } from '@/demos/registry'
import { useI18n } from '@/hooks/useI18n'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { locale, t } = useI18n()
  const project = findProject(slug)

  if (!project) {
    return (
      <Container className="py-24 text-center">
        <h1 className="text-2xl font-semibold">{t.detail.notFoundTitle}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">{t.detail.notFoundText}</p>
        <ButtonLink to="/projetos" className="mt-8">
          {t.detail.back}
        </ButtonLink>
      </Container>
    )
  }

  const index = projects.findIndex((p) => p.slug === project.slug)
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const Icon = project.icon
  const hasCaptures = Boolean(project.captures?.length)
  const gallery = (
    <Section id="galeria" title={t.detail.gallery} subtitle={hasCaptures ? undefined : t.detail.screensNote}>
      <ScreenGallery key={project.slug} screens={project.screens} captures={project.captures} />
    </Section>
  )
  const demos = (project.demos ?? []).flatMap((slug) => {
    const entry = demoRegistry[slug]
    return entry ? [{ slug, title: entry.title[locale] }] : []
  })

  return (
    <>
      <Container className="pt-10 pb-6 sm:pt-14">
        <Link
          to="/projetos"
          className="inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-cyan-700 dark:text-slate-400 dark:hover:text-cyan-300"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          {t.detail.back}
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-12 w-12 place-items-center rounded-xl bg-linear-to-br from-cyan-400/20 to-violet-500/20 text-cyan-600 dark:text-cyan-300"
          >
            <Icon size={24} />
          </span>
          <p className="font-mono text-xs tracking-wide text-cyan-700 uppercase dark:text-cyan-300">
            {project.categoryLabel[locale]}
          </p>
          <Badge>{hasCaptures ? t.detail.captures : t.projectCard.conceptual}</Badge>
        </div>
        <h1 className="animate-fade-up mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">
          <span className="text-gradient">{project.title[locale]}</span>
        </h1>
        <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-400">{project.summary[locale]}</p>
        <p className="mt-4 max-w-3xl rounded-xl border border-cyan-500/30 bg-cyan-500/5 px-4 py-3 text-sm text-slate-700 dark:text-slate-300">
          {hasCaptures ? t.detail.captureNote : t.detail.anonymizedNote}
        </p>
        {demos.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {demos.map((d) => (
              <ButtonLink key={d.slug} to={`/demo/${d.slug}`} size="lg">
                <Play size={18} aria-hidden="true" />
                {t.projectCard.exploreDemo}: {d.title}
              </ButtonLink>
            ))}
          </div>
        )}
      </Container>

      {hasCaptures && gallery}
      <Section id="contexto" title={t.detail.context}>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <h3 className="font-semibold">{t.detail.problem}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{project.problem[locale]}</p>
          </Card>
          <Card>
            <h3 className="font-semibold">{t.detail.solution}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{project.solution[locale]}</p>
          </Card>
        </div>
      </Section>

      <Section id="tecnologias" title={t.detail.technologies}>
        <ul className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li key={tech}>
              <Badge className="px-4 py-1.5 text-sm">{tech}</Badge>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="arquitetura" title={t.detail.architecture}>
        <ol className="grid gap-4 md:grid-cols-4">
          {project.architecture.map((step, i) => (
            <li key={step.title.pt} className="relative">
              <Card className="h-full">
                <span className="font-mono text-xs text-cyan-700 dark:text-cyan-300">
                  {t.detail.step} {i + 1}
                </span>
                <h3 className="mt-2 font-semibold">{step.title[locale]}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{step.description[locale]}</p>
              </Card>
              {i < project.architecture.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  size={18}
                  className="absolute top-1/2 -right-3.5 z-10 hidden -translate-y-1/2 text-cyan-500 md:block"
                />
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="funcionalidades" title={t.detail.features}>
        <ul className="grid gap-3 sm:grid-cols-2">
          {project.features[locale].map((f) => (
            <li key={f} className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
              <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-cyan-600 dark:text-cyan-300" />
              {f}
            </li>
          ))}
        </ul>
      </Section>

      {!hasCaptures && gallery}

      <Section id="desafios" title={t.detail.challenges}>
        <ul className="grid gap-4 md:grid-cols-3">
          {project.challenges[locale].map((c) => (
            <li key={c}>
              <Card className="h-full text-sm text-slate-700 dark:text-slate-300">{c}</Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="resultados" title={t.detail.outcomes} subtitle={t.detail.outcomesNote}>
        <ul className="grid gap-4 md:grid-cols-3">
          {project.outcomes[locale].map((o) => (
            <li key={o}>
              <Card className="h-full text-sm text-slate-700 dark:text-slate-300">{o}</Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="codigo" title={t.detail.code} subtitle={t.detail.codeNote}>
        <CodeBlock title={project.snippet.title[locale]} language={project.snippet.language} code={project.snippet.code} />
      </Section>

      {demos.length > 0 && (
        <Container className="pb-12">
          <div className="rounded-3xl border border-slate-200 bg-linear-to-br from-cyan-500/10 to-violet-500/10 p-8 text-center sm:p-12 dark:border-white/10">
            <h2 className="text-2xl font-semibold">{t.detail.demoTitle}</h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-400">{t.detail.demoText}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {demos.map((d) => (
                <ButtonLink key={d.slug} to={`/demo/${d.slug}`} size="lg" variant="secondary">
                  <Play size={18} aria-hidden="true" />
                  {d.title}
                </ButtonLink>
              ))}
            </div>
          </div>
        </Container>
      )}

      <Container className="pb-20">
        <nav aria-label={t.projects.title} className="flex flex-wrap justify-between gap-3">
          <ButtonLink to={`/projetos/${previous.slug}`} variant="ghost" aria-label={`${t.detail.previous}: ${previous.title[locale]}`}>
            <ArrowLeft size={16} aria-hidden="true" />
            {previous.title[locale]}
          </ButtonLink>
          <ButtonLink to={`/projetos/${next.slug}`} variant="ghost" aria-label={`${t.detail.next}: ${next.title[locale]}`}>
            {next.title[locale]}
            <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        </nav>
      </Container>
    </>
  )
}
