import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6'
import { CopyEmailButton } from '@/components/contact/CopyEmailButton'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useI18n } from '@/hooks/useI18n'
import type { ContactChannels as Channels } from '@/utils/contact'

/** Canais diretos. Cada item só é exibido quando o dado correspondente está configurado e válido. */
export function ContactChannels({ channels }: { channels: Channels }) {
  const { t } = useI18n()
  const { whatsapp, email, linkedin, github } = channels
  const hasAny = whatsapp || email || linkedin || github

  return (
    <Card className="space-y-6 hover:translate-y-0">
      <h2 className="text-lg font-semibold">{t.contact.channelsTitle}</h2>
      {!hasAny && <p className="text-sm text-slate-600 dark:text-slate-400">{t.contact.noChannels}</p>}

      {whatsapp && (
        <div>
          <ButtonLink href={whatsapp.url} variant="whatsapp" size="lg" className="w-full sm:w-auto">
            <FaWhatsapp size={20} aria-hidden="true" />
            {t.contact.whatsappCta}
          </ButtonLink>
          <p className="mt-2 text-xs text-slate-500">
            {whatsapp.display} · {t.contact.whatsappHint}
          </p>
        </div>
      )}

      {email && (
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-medium">
            <Mail size={16} aria-hidden="true" />
            {t.contact.emailLabel}
          </p>
          <p className="mb-3 font-mono text-sm break-all text-slate-700 dark:text-slate-300">{email.address}</p>
          <div className="flex flex-wrap items-center gap-3">
            <ButtonLink href={email.mailto} variant="secondary">
              {t.contact.emailCta}
            </ButtonLink>
            <CopyEmailButton email={email.address} />
          </div>
        </div>
      )}

      {(linkedin || github) && (
        <ul aria-label={t.contact.profilesLabel} className="flex flex-wrap gap-3">
          {linkedin && (
            <li>
              <ButtonLink href={linkedin} variant="secondary" aria-label={t.footer.linkedinLabel}>
                <FaLinkedin size={16} aria-hidden="true" /> LinkedIn
              </ButtonLink>
            </li>
          )}
          {github && (
            <li>
              <ButtonLink href={github} variant="secondary" aria-label={t.footer.githubLabel}>
                <FaGithub size={16} aria-hidden="true" /> GitHub
              </ButtonLink>
            </li>
          )}
        </ul>
      )}
    </Card>
  )
}
