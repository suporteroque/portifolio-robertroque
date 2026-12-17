import { ArrowLeft, FlaskConical } from 'lucide-react'
import { Link, Outlet, useParams } from 'react-router-dom'
import { projectsForDemo } from '@/data/projects'
import { demoRegistry } from '@/demos/registry'
import { useI18n } from '@/hooks/useI18n'

/** Moldura das demonstrações: aviso permanente de ambiente fictício e retorno ao portfólio. */
export default function DemoLayout() {
  const { slug } = useParams()
  const { locale, t } = useI18n()
  const entry = slug ? demoRegistry[slug] : undefined
  const related = projectsForDemo(slug)[0]
  const backTo = related ? `/projetos/${related.slug}` : '/projetos'

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-amber-400/30 bg-amber-50/90 backdrop-blur dark:bg-amber-950/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 sm:px-6">
          <p role="note" className="flex items-center gap-2 text-sm text-amber-900 dark:text-amber-200">
            <FlaskConical size={16} aria-hidden="true" className="shrink-0" />
            {t.demo.banner}
          </p>
          <Link
            to={backTo}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-700/30 px-3 py-1.5 text-sm font-medium text-amber-900 transition hover:bg-amber-200/60 dark:border-amber-300/30 dark:text-amber-100 dark:hover:bg-amber-300/10"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {t.demo.back}
          </Link>
        </div>
        {entry && <h1 className="mx-auto max-w-7xl px-4 pb-2 text-base font-semibold sm:px-6">{entry.title[locale]}</h1>}
      </header>
      <main id="conteudo" className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
