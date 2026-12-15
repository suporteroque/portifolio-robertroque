import { buildMailtoUrl } from '@/utils/contact'

export interface ContactFormValues {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactFieldError = 'short' | 'long' | 'invalid'
export type ContactFormErrors = Partial<Record<keyof ContactFormValues, ContactFieldError>>

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  subject: { min: 3, max: 120 },
  message: { min: 10, max: 2000 },
} as const

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function checkLength(value: string, { min, max }: { min: number; max: number }): ContactFieldError | undefined {
  const length = value.trim().length
  if (length < min) return 'short'
  if (length > max) return 'long'
  return undefined
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {}
  const name = checkLength(values.name, CONTACT_LIMITS.name)
  const subject = checkLength(values.subject, CONTACT_LIMITS.subject)
  const message = checkLength(values.message, CONTACT_LIMITS.message)
  if (name) errors.name = name
  if (subject) errors.subject = subject
  if (message) errors.message = message
  const email = values.email.trim()
  if (!EMAIL_PATTERN.test(email) || email.length > 254) errors.email = 'invalid'
  return errors
}

export function buildContactMailto(to: string, values: ContactFormValues): string | null {
  const body = `${values.message.trim()}\n\n— ${values.name.trim()} <${values.email.trim()}>`
  return buildMailtoUrl(to, values.subject.trim(), body)
}

/** Isolado para facilitar os testes: abre o cliente de e-mail padrão do usuário. */
export function openMailClient(url: string): void {
  window.location.href = url
}

interface SendOptions {
  fetchFn?: typeof fetch
  timeoutMs?: number
}

/** Envia ao Formspree. Retorna true somente se o serviço confirmou o recebimento (HTTP 2xx). */
export async function sendToFormspree(
  endpoint: string,
  values: ContactFormValues,
  { fetchFn = fetch, timeoutMs = 15000 }: SendOptions = {},
): Promise<boolean> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetchFn(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      }),
      signal: controller.signal,
    })
    return response.ok
  } catch {
    return false
  } finally {
    clearTimeout(timer)
  }
}
