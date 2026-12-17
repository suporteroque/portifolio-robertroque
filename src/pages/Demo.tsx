import { Loader2 } from 'lucide-react'
import { Suspense } from 'react'
import { useParams } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'
import { demoRegistry } from '@/demos/registry'
import { useI18n } from '@/hooks/useI18n'

export default function Demo() {
  const { slug } = useParams()
  const { t } = useI18n()
  const entry = slug ? demoRegistry[slug] : undefined

  if (!entry) {
    return (
      <Container className="py-24 text-center">
        <p className="text-slate-600 dark:text-slate-400">{t.demo.notFound}</p>
      </Container>
    )
  }

  const DemoComponent = entry.Component
  return (
    <ErrorBoundary key={slug} title={t.demo.loadError} retryLabel={t.demo.retry}>
      <Suspense
        fallback={
          <div role="status" className="flex items-center justify-center gap-3 py-24 text-slate-600 dark:text-slate-400">
            <Loader2 size={20} aria-hidden="true" className="animate-spin" />
            {t.demo.loading}
          </div>
        }
      >
        <DemoComponent />
      </Suspense>
    </ErrorBoundary>
  )
}
