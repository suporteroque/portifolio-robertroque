export type Locale = 'pt' | 'en'

export interface WhatsAppConfig {
  /** Formato internacional, apenas dígitos: país + DDD + número. */
  number?: string
  messages?: Partial<Record<Locale, string>>
}

export interface ContactConfig {
  email?: string
  github?: string
  linkedin?: string
  whatsapp?: WhatsAppConfig
  /** Endpoint público do Formspree (https://formspree.io/f/...). Opcional. */
  formspreeEndpoint?: string
}

export interface SiteConfig {
  name: string
  contact: ContactConfig
}
