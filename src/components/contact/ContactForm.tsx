import { Loader2, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Field, TextArea, TextInput } from '@/components/ui/Form'
import { useI18n } from '@/hooks/useI18n'
import type { ContactChannels } from '@/utils/contact'
import {
  CONTACT_LIMITS,
  buildContactMailto,
  openMailClient,
  sendToFormspree,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '@/utils/contactForm'

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

const EMPTY: ContactFormValues = { name: '', email: '', subject: '', message: '' }
const FIELD_ORDER: (keyof ContactFormValues)[] = ['name', 'email', 'subject', 'message']

/**
 * Sem backend próprio: usa Formspree (se configurado) ou abre o cliente de e-mail via mailto.
 * O sucesso só é exibido quando o serviço confirma o envio; no mailto a mensagem é apenas informativa.
 */
export function ContactForm({ channels }: { channels: ContactChannels }) {
  const { t } = useI18n()
  const [values, setValues] = useState<ContactFormValues>(EMPTY)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [honeypot, setHoneypot] = useState('')

  const mode = channels.formEndpoint ? 'service' : channels.email ? 'mailto' : 'unavailable'
  const busy = status === 'sending'

  const errorText = (field: keyof ContactFormValues): string | undefined => {
    const code = errors[field]
    if (!code) return undefined
    if (code === 'long') return t.contact.errTooLong
    return { name: t.contact.errName, email: t.contact.errEmail, subject: t.contact.errSubject, message: t.contact.errMessage }[field]
  }
  const aria = (field: keyof ContactFormValues) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  })
  const set = (field: keyof ContactFormValues, value: string) => {
    setValues((v) => ({ ...v, [field]: value }))
    if (status !== 'idle' && status !== 'sending') setStatus('idle')
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (busy || mode === 'unavailable') return

    const found = validateContactForm(values)
    setErrors(found)
    const firstInvalid = FIELD_ORDER.find((f) => found[f])
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    if (honeypot) {
      setStatus('error')
      return
    }

    if (mode === 'service' && channels.formEndpoint) {
      setStatus('sending')
      const ok = await sendToFormspree(channels.formEndpoint, values)
      if (ok) setValues(EMPTY)
      setStatus(ok ? 'sent' : 'error')
      return
    }

    const url = channels.email ? buildContactMailto(channels.email.address, values) : null
    if (!url) {
      setStatus('error')
      return
    }
    openMailClient(url)
    setStatus('mailto')
  }

  const feedback =
    status === 'sent'
      ? { text: t.contact.sentOk, tone: 'text-emerald-700 dark:text-emerald-300', role: 'status' as const }
      : status === 'mailto'
        ? { text: t.contact.mailtoOpened, tone: 'text-cyan-800 dark:text-cyan-300', role: 'status' as const }
        : status === 'error'
          ? { text: t.contact.sendError, tone: 'text-rose-700 dark:text-rose-300', role: 'alert' as const }
          : null

  return (
    <Card className="hover:translate-y-0">
      <h2 className="text-lg font-semibold">{t.contact.formTitle}</h2>

      {mode === 'unavailable' ? (
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">{t.contact.unavailable}</p>
      ) : (
        <form onSubmit={(e) => void submit(e)} noValidate className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t.contact.name} htmlFor="contact-name" error={errorText('name')}>
              <TextInput id="contact-name" autoComplete="name" maxLength={CONTACT_LIMITS.name.max + 20} value={values.name} onChange={(e) => set('name', e.target.value)} disabled={busy} {...aria('name')} />
            </Field>
            <Field label={t.contact.email} htmlFor="contact-email" error={errorText('email')}>
              <TextInput id="contact-email" type="email" autoComplete="email" value={values.email} onChange={(e) => set('email', e.target.value)} disabled={busy} {...aria('email')} />
            </Field>
          </div>
          <Field label={t.contact.subject} htmlFor="contact-subject" error={errorText('subject')}>
            <TextInput id="contact-subject" value={values.subject} onChange={(e) => set('subject', e.target.value)} disabled={busy} {...aria('subject')} />
          </Field>
          <Field label={t.contact.message} htmlFor="contact-message" error={errorText('message')}>
            <TextArea id="contact-message" rows={6} value={values.message} onChange={(e) => set('message', e.target.value)} disabled={busy} {...aria('message')} />
            <p className="mt-1 text-right text-xs text-slate-500" aria-hidden="true">
              {values.message.trim().length}/{CONTACT_LIMITS.message.max}
            </p>
          </Field>

          {/* Campo-isca anti-spam: invisível para pessoas */}
          <div aria-hidden="true" className="sr-only">
            <label>
              Website
              <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit" size="lg" disabled={busy}>
              {busy ? <Loader2 size={18} aria-hidden="true" className="animate-spin" /> : <Send size={18} aria-hidden="true" />}
              {busy ? t.contact.sending : mode === 'service' ? t.contact.send : t.contact.sendMailto}
            </Button>
            <p className="text-xs text-slate-500">{mode === 'service' ? t.contact.noteService : t.contact.noteMailto}</p>
          </div>

          <div aria-live="polite" className="min-h-6">
            {feedback && (
              <p role={feedback.role} className={`text-sm font-medium ${feedback.tone}`}>
                {feedback.text}
              </p>
            )}
          </div>
        </form>
      )}
    </Card>
  )
}
