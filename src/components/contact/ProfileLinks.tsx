import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { ButtonLink } from '@/components/ui/Button'
import { siteConfig } from '@/config/site.config'
import { useI18n } from '@/hooks/useI18n'
import { resolveContactChannels } from '@/utils/contact'

/** Links de perfis profissionais; exibe apenas os canais configurados. */
export function ProfileLinks({ ariaLabel }: { ariaLabel: string }) {
  const { locale, t } = useI18n()
  const { email, github, linkedin } = resolveContactChannels(siteConfig.contact, locale)
  if (!email && !github && !linkedin) return null
  return (
    <ul aria-label={ariaLabel} className="flex flex-wrap gap-3">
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
      {email && (
        <li>
          <ButtonLink href={email.mailto} variant="secondary" aria-label={t.footer.emailLabel}>
            <Mail size={16} aria-hidden="true" /> E-mail
          </ButtonLink>
        </li>
      )}
    </ul>
  )
}
