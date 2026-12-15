import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { LanguageToggle } from '@/components/layout/LanguageToggle'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { Container } from '@/components/ui/Container'
import { useI18n } from '@/hooks/useI18n'
import { siteConfig } from '@/config/site.config'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive
      ? 'text-cyan-700 dark:text-cyan-300'
      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
  }`

export function Header() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)

  const items = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/sobre', label: t.nav.about },
    { to: '/projetos', label: t.nav.projects },
    { to: '/tecnologias', label: t.nav.technologies },
    { to: '/contato', label: t.nav.contact },
  ]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/70 backdrop-blur-lg dark:border-white/10 dark:bg-slate-950/70">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" className="group flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-xl bg-linear-to-br from-cyan-400 to-violet-500 font-mono text-sm font-bold text-slate-950 transition group-hover:rotate-6"
          >
            RR
          </span>
          <span className="sr-only text-sm font-semibold tracking-tight sm:not-sr-only">{siteConfig.name}</span>
        </Link>

        <nav aria-label={t.nav.primary} className="hidden items-center gap-1 md:flex">
          {items.map((i) => (
            <NavLink key={i.to} to={i.to} end={i.end} className={linkClass}>
              {i.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-300 text-slate-700 md:hidden dark:border-white/15 dark:text-slate-300"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={t.nav.primary}
          className="border-t border-slate-200/70 bg-white/95 md:hidden dark:border-white/10 dark:bg-slate-950/95"
        >
          <Container className="flex flex-col py-3">
            {items.map((i) => (
              <NavLink
                key={i.to}
                to={i.to}
                end={i.end}
                className={({ isActive }) => `${linkClass({ isActive })} py-3 text-base`}
                onClick={() => setOpen(false)}
              >
                {i.label}
              </NavLink>
            ))}
          </Container>
        </nav>
      )}
    </header>
  )
}
