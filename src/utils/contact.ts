import type { ContactConfig, Locale } from '@/types/site'

const PHONE_SEPARATORS = /[\s()+.-]/g
const DEFAULT_WHATSAPP_MESSAGE = ''

/** Retorna somente dígitos (E.164, 10 a 15 dígitos) ou null se ausente/inválido. */
export function normalizeWhatsAppNumber(raw?: string): string | null {
  if (!raw) return null
  const digits = raw.trim().replace(PHONE_SEPARATORS, '')
  return /^\d{10,15}$/.test(digits) ? digits : null
}

export function buildWhatsAppUrl(number?: string, message?: string): string | null {
  const normalized = normalizeWhatsAppNumber(number)
  if (!normalized) return null
  const text = message?.trim() ?? DEFAULT_WHATSAPP_MESSAGE
  const query = text ? `?text=${encodeURIComponent(text)}` : ''
  return `https://wa.me/${normalized}${query}`
}

export function formatPhoneDisplay(digits: string): string {
  const br = /^55(\d{2})(\d{4,5})(\d{4})$/.exec(digits)
  return br ? `+55 (${br[1]}) ${br[2]}-${br[3]}` : `+${digits}`
}

export function isValidEmail(value?: string): boolean {
  return !!value && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
}

export function buildMailtoUrl(email?: string, subject?: string, body?: string): string | null {
  if (!isValidEmail(email)) return null
  const params: string[] = []
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`)
  if (body) params.push(`body=${encodeURIComponent(body)}`)
  return `mailto:${email!.trim()}${params.length ? `?${params.join('&')}` : ''}`
}

/** Aceita apenas URLs https cujo host seja um dos domínios permitidos (ou subdomínio). */
export function normalizeExternalUrl(raw: string | undefined, allowedHosts: string[]): string | null {
  if (!raw?.trim()) return null
  try {
    const url = new URL(raw.trim())
    if (url.protocol !== 'https:') return null
    const host = url.hostname.toLowerCase()
    const allowed = allowedHosts.some((h) => host === h || host.endsWith(`.${h}`))
    return allowed ? url.toString() : null
  } catch {
    return null
  }
}

export interface ContactChannels {
  email: { address: string; mailto: string } | null
  whatsapp: { url: string; display: string } | null
  github: string | null
  linkedin: string | null
  formEndpoint: string | null
}

/** Resolve os canais válidos; qualquer valor ausente ou inválido vira null, sem lançar erro. */
export function resolveContactChannels(config: ContactConfig | undefined, locale: Locale): ContactChannels {
  const email = config?.email?.trim() ?? ''
  const number = normalizeWhatsAppNumber(config?.whatsapp?.number)
  const message = config?.whatsapp?.messages?.[locale] ?? config?.whatsapp?.messages?.pt
  const whatsappUrl = buildWhatsAppUrl(number ?? undefined, message)

  return {
    email: isValidEmail(email) ? { address: email, mailto: buildMailtoUrl(email)! } : null,
    whatsapp: number && whatsappUrl ? { url: whatsappUrl, display: formatPhoneDisplay(number) } : null,
    github: normalizeExternalUrl(config?.github, ['github.com']),
    linkedin: normalizeExternalUrl(config?.linkedin, ['linkedin.com']),
    formEndpoint: normalizeExternalUrl(config?.formspreeEndpoint, ['formspree.io']),
  }
}
