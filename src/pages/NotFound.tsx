import { ButtonLink } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { useI18n } from '@/hooks/useI18n'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <Container className="py-24 text-center">
      <p className="font-mono text-6xl font-semibold text-gradient">404</p>
      <h1 className="mt-4 text-2xl font-semibold">{t.notFound.title}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{t.notFound.text}</p>
      <ButtonLink to="/" className="mt-8">
        {t.notFound.back}
      </ButtonLink>
    </Container>
  )
}
