import { ArrowRight } from 'lucide-react'
import { HeroTerminal } from '@/components/home/HeroTerminal'
import { ProjectCard } from '@/components/projects/ProjectCard'
import { Badge } from '@/components/ui/Badge'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { siteConfig } from '@/config/site.config'
import { featuredSlugs, projects } from '@/data/projects'
import { specialties } from '@/data/specialties'
import { useI18n } from '@/hooks/useI18n'

const STACK = ['Python', 'FastAPI', 'Streamlit', 'PostgreSQL', 'DuckDB', 'Pandas', 'Selenium', 'Playwright', 'React', 'TypeScript']

export default function Home() {
  const { locale, t } = useI18n()
  return (
    <>
      <Container className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="animate-fade-up font-mono text-sm text-cyan-700 dark:text-cyan-300">{t.home.greeting}</p>
          <h1 className="animate-fade-up mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">
            <span className="text-gradient">{siteConfig.name}</span>
          </h1>
          <p className="animate-fade-up mt-4 text-xl text-slate-800 sm:text-2xl dark:text-slate-200">{t.home.role}</p>
          <p className="animate-fade-up mt-6 max-w-2xl text-slate-600 dark:text-slate-400">{t.home.headline}</p>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label={t.home.stackLabel}>
            {STACK.map((s) => (
              <li key={s}>
                <Badge>{s}</Badge>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink to="/projetos" size="lg">
              {t.home.ctaProjects}
              <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
            <ButtonLink to="/contato" variant="secondary" size="lg">
              {t.home.ctaContact}
            </ButtonLink>
          </div>
        </div>
        <div className="hidden justify-self-end lg:block">
          <HeroTerminal />
        </div>
      </Container>

      <Section id="areas" title={t.home.specialtiesTitle} subtitle={t.home.specialtiesSubtitle}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {specialties.map(({ id, icon: Icon, title, description }) => (
            <li key={id}>
              <Card className="h-full">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 place-items-center rounded-xl bg-linear-to-br from-cyan-400/20 to-violet-500/20 text-cyan-600 dark:text-cyan-300"
                >
                  <Icon size={22} />
                </span>
                <h3 className="mt-4 font-semibold">{title[locale]}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{description[locale]}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="destaques"
        title={t.home.featuredTitle}
        subtitle={t.home.featuredSubtitle}
        action={
          <ButtonLink to="/projetos" variant="ghost">
            {t.home.viewAllProjects}
            <ArrowRight size={16} aria-hidden="true" />
          </ButtonLink>
        }
      >
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.filter((p) => featuredSlugs.includes(p.slug)).map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </Section>

      <Container className="pb-20">
        <div className="rounded-3xl border border-slate-200 bg-linear-to-br from-cyan-500/10 to-violet-500/10 p-8 text-center sm:p-12 dark:border-white/10">
          <h2 className="text-2xl font-semibold sm:text-3xl">{t.home.ctaTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-400">{t.home.ctaText}</p>
          <ButtonLink to="/contato" size="lg" className="mt-6">
            {t.home.ctaContact}
          </ButtonLink>
        </div>
      </Container>
    </>
  )
}
