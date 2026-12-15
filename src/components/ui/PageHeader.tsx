import { Container } from '@/components/ui/Container'
import { useI18n } from '@/hooks/useI18n'

/** Cabeçalho padrão das páginas internas. */
export function PageHeader({ title, description }: { title: string; description?: string }) {
  const { t } = useI18n()
  return (
    <Container className="py-16 sm:py-20">
      <h1 className="animate-fade-up text-3xl font-semibold tracking-tight sm:text-4xl">
        <span className="text-gradient">{title}</span>
      </h1>
      <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-400">{description ?? t.pages.comingSoon}</p>
    </Container>
  )
}
