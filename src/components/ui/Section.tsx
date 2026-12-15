import type { ReactNode } from 'react'
import { Container } from '@/components/ui/Container'

interface SectionProps {
  title: string
  subtitle?: string
  id?: string
  action?: ReactNode
  children: ReactNode
}

export function Section({ title, subtitle, id, action, children }: SectionProps) {
  const headingId = id ? `${id}-title` : undefined
  return (
    <section id={id} aria-labelledby={headingId} className="py-10 sm:py-14">
      <Container>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 id={headingId} className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </h2>
            {subtitle && <p className="mt-2 text-slate-600 dark:text-slate-400">{subtitle}</p>}
          </div>
          {action}
        </div>
        {children}
      </Container>
    </section>
  )
}
