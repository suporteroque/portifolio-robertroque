import type { SiteConfig } from '@/types/site'

/**
 * Único ponto de edição para identidade e canais de contato.
 * Campos vazios são tratados como "pendentes": o item correspondente
 * simplesmente não é exibido na interface.
 */
export const siteConfig: SiteConfig = {
  name: 'Robert Martins Roque',
  contact: {
    email: 'suporteroquetecnologia@gmail.com',
    // Perfil público (a URL informada do repositório pertence a este perfil)
    github: 'https://github.com/suporteroque',
    linkedin: 'https://www.linkedin.com/in/robert-martins-roque-a045105a/',
    whatsapp: {
      // País + DDD + número, sem espaços ou símbolos.
      number: '5531971631588',
      messages: {
        pt: 'Olá, Robert! Conheci seu portfólio e gostaria de conversar sobre seus projetos e possíveis oportunidades profissionais.',
        en: "Hello, Robert! I came across your portfolio and would like to talk about your projects and possible professional opportunities.",
      },
    },
    // OPCIONAL: https://formspree.io/f/SEU_ID. Vazio = envio via mailto.
    formspreeEndpoint: '',
  },
}
