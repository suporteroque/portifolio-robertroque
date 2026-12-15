import { Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6'
import { Container } from '@/components/ui/Container'
import { siteConfig } from '@/config/site.config'
import { useI18n } from '@/hooks/useI18n'
import { resolveContactChannels } from '@/utils/contact'

const iconLink =
  'grid h-10 w-10 place-items-center rounded-xl border border-slate-300 text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-white/15 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300'

function External({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className={iconLink}>
      {children}
    </a>
  )
}

export function Footer() {
  const { t, locale } = useI18n()
  const channels = resolveContactChannels(siteConfig.contact, locale)
  const hasChannels = channels.email || channels.github || channels.linkedin || channels.whatsapp

  return (
    // pb extra no mobile evita sobreposição com o botão flutuante do WhatsApp
    <footer className="border-t border-slate-200/70 pb-24 sm:pb-8 dark:border-white/10">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
          <p className="font-medium text-slate-900 dark:text-slate-100">{siteConfig.name}</p>
          <p>{t.footer.demoNotice}</p>
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. {t.footer.rights}
          </p>
        </div>

        {hasChannels && (
          <ul aria-label={t.footer.contactLabel} className="flex items-center gap-2">
            {channels.email && (
              <li>
                <a href={channels.email.mailto} aria-label={t.footer.emailLabel} title={channels.email.address} className={iconLink}>
                  <Mail size={18} aria-hidden="true" />
                </a>
              </li>
            )}
            {channels.github && (
              <li>
                <External href={channels.github} label={t.footer.githubLabel}>
                  <FaGithub size={18} aria-hidden="true" />
                </External>
              </li>
            )}
            {channels.linkedin && (
              <li>
                <External href={channels.linkedin} label={t.footer.linkedinLabel}>
                  <FaLinkedin size={18} aria-hidden="true" />
                </External>
              </li>
            )}
            {channels.whatsapp && (
              <li>
                <External href={channels.whatsapp.url} label={t.footer.whatsappLabel}>
                  <FaWhatsapp size={18} aria-hidden="true" />
                </External>
              </li>
            )}
          </ul>
        )}
      </Container>
    </footer>
  )
}
