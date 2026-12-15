import { Check } from 'lucide-react'
import { ProfileLinks } from '@/components/contact/ProfileLinks'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { aboutParagraphs, journey, principles } from '@/data/about'
import { specialties } from '@/data/specialties'
import { useI18n } from '@/hooks/useI18n'

export default function About() {
  const { locale, t } = useI18n()
  return (
    <>
      <PageHeader title={t.about.title} description={t.about.subtitle} />

      <Section id="apresentacao" title={t.about.whoTitle}>
        <div className="grid gap-10 md:grid-cols-[auto_1fr] md:items-start">
          <div
            role="img"
            aria-label={t.about.avatarLabel}
            className="grid h-28 w-28 place-items-center rounded-3xl bg-linear-to-br from-cyan-400 to-violet-500 font-mono text-4xl font-bold text-slate-950 shadow-xl shadow-cyan-500/20"
          >
            RR
          </div>
          <div className="max-w-3xl space-y-4 text-slate-700 dark:text-slate-300">
            {aboutParagraphs[locale].map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="pt-2">
              <ProfileLinks ariaLabel={t.about.profiles} />
            </div>
          </div>
        </div>
      </Section>

      <Section id="trajetoria" title={t.about.journeyTitle}>
        <ol className="grid gap-4 md:grid-cols-3">
          {journey.map((j) => (
            <li key={j.id}>
              <Card className="h-full">
                <span className="font-mono text-xs text-cyan-700 dark:text-cyan-300">{j.period[locale]}</span>
                <h3 className="mt-2 font-semibold">{j.title[locale]}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{j.text[locale]}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="atuacao" title={t.about.areasTitle}>
        <ul className="grid gap-4 md:grid-cols-2">
          {specialties.map(({ id, icon: Icon, title, description, highlights }) => (
            <li key={id}>
              <Card className="h-full">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 place-items-center rounded-xl bg-linear-to-br from-cyan-400/20 to-violet-500/20 text-cyan-600 dark:text-cyan-300"
                  >
                    <Icon size={22} />
                  </span>
                  <h3 className="font-semibold">{title[locale]}</h3>
                </div>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{description[locale]}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {highlights[locale].map((h) => (
                    <li key={h} className="flex gap-2">
                      <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-cyan-600 dark:text-cyan-300" />
                      {h}
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="principios" title={t.about.principlesTitle}>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p) => (
            <li key={p.id}>
              <Card className="h-full">
                <h3 className="font-semibold">{p.title[locale]}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{p.text[locale]}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Container className="pb-20">
        <div className="rounded-3xl border border-slate-200 bg-linear-to-br from-cyan-500/10 to-violet-500/10 p-8 text-center sm:p-12 dark:border-white/10">
          <h2 className="text-2xl font-semibold">{t.about.ctaTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-400">{t.about.ctaText}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink to="/projetos">{t.home.ctaProjects}</ButtonLink>
            <ButtonLink to="/contato" variant="secondary">
              {t.home.ctaContact}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </>
  )
}
