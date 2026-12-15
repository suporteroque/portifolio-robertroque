import { ContactChannels } from '@/components/contact/ContactChannels'
import { ContactForm } from '@/components/contact/ContactForm'
import { Container } from '@/components/ui/Container'
import { PageHeader } from '@/components/ui/PageHeader'
import { siteConfig } from '@/config/site.config'
import { useI18n } from '@/hooks/useI18n'
import { resolveContactChannels } from '@/utils/contact'

export default function Contact() {
  const { locale, t } = useI18n()
  const channels = resolveContactChannels(siteConfig.contact, locale)
  return (
    <>
      <PageHeader title={t.contact.title} description={t.contact.subtitle} />
      <Container className="grid gap-6 pb-20 lg:grid-cols-[1fr_1.3fr] lg:items-start">
        <ContactChannels channels={channels} />
        <ContactForm channels={channels} />
      </Container>
    </>
  )
}
