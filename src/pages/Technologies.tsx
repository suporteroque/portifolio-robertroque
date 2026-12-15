import { Card } from '@/components/ui/Card'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'
import { technologyGroups } from '@/data/technologies'
import { useI18n } from '@/hooks/useI18n'

export default function Technologies() {
  const { locale, t } = useI18n()
  return (
    <>
      <PageHeader title={t.technologies.title} description={t.technologies.subtitle} />
      {technologyGroups.map((group) => (
        <Section key={group.id} id={group.id} title={group.title[locale]}>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map(({ name, icon: Icon, description }) => (
              <li key={name}>
                <Card className="flex h-full items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-900/5 text-slate-800 dark:bg-white/10 dark:text-slate-100"
                  >
                    <Icon size={22} />
                  </span>
                  <div>
                    <h3 className="font-semibold">{name}</h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{description[locale]}</p>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  )
}
