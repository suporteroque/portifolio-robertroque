import type { Localized } from '@/types/content'

/**
 * Resumo profissional baseado no perfil público, sem citar órgãos, instituições,
 * cargos internos ou dados funcionais. Revise antes de publicar.
 */
export const aboutParagraphs: Localized<string[]> = {
  pt: [
    'Sou Robert Martins Roque, profissional de tecnologia da informação com mais de 15 anos de experiência, atuando em atendimento a clientes internos e externos, service desk, administração de servidores Linux e Windows, redes físicas e lógicas e manutenção de computadores e notebooks.',
    'Formado em Análise e Desenvolvimento de Sistemas, hoje atuo com análise de dados, desenvolvimento de aplicativos e automações para a melhoria de processos internos, utilizando Python e suas bibliotecas, consultas em PostgreSQL, painéis em Power BI e recursos de inteligência artificial.',
    'Também sou professor no curso técnico em Informática desde 2016, ensinando lógica e linguagens de programação, desenvolvimento web, segurança de sistemas e análise de dados.',
    'Neste portfólio apresento cases baseados em projetos reais, descritos de forma anonimizada e com telas recriadas a partir de dados fictícios, para demonstrar minha forma de pensar arquitetura, automação e qualidade de código.',
  ],
  en: [
    "I'm Robert Martins Roque, an information technology professional with over 15 years of experience in internal and external customer support, service desk, Linux and Windows server administration, physical and logical networks and computer maintenance.",
    'With a degree in Systems Analysis and Development, I now work with data analysis, application development and automation to improve internal processes, using Python and its libraries, PostgreSQL queries, Power BI dashboards and artificial intelligence tools.',
    'I have also been a teacher in a technical IT course since 2016, teaching programming logic and languages, web development, systems security and data analysis.',
    'In this portfolio I present cases based on real projects, described anonymously and with screens recreated from fictitious data, to show how I approach architecture, automation and code quality.',
  ],
}

export interface JourneyItem {
  id: string
  period: Localized
  title: Localized
  text: Localized
}

export const journey: JourneyItem[] = [
  {
    id: 'it',
    period: { pt: 'Mais de 15 anos', en: '15+ years' },
    title: { pt: 'Tecnologia da informação', en: 'Information technology' },
    text: {
      pt: 'Atendimento a clientes internos e externos, service desk, administração de servidores Linux e Windows, redes físicas e lógicas e manutenção de equipamentos.',
      en: 'Internal and external customer support, service desk, Linux and Windows server administration, physical and logical networks and equipment maintenance.',
    },
  },
  {
    id: 'teaching',
    period: { pt: 'Desde 2016', en: 'Since 2016' },
    title: { pt: 'Docência em informática', en: 'IT teaching' },
    text: {
      pt: 'Professor no curso técnico em Informática: lógica e linguagens de programação, desenvolvimento web, segurança de sistemas, estatística e análise de dados.',
      en: 'Teacher in a technical IT course: programming logic and languages, web development, systems security, statistics and data analysis.',
    },
  },
  {
    id: 'data',
    period: { pt: 'Atualmente', en: 'Currently' },
    title: { pt: 'Dados, aplicativos e automações', en: 'Data, apps and automation' },
    text: {
      pt: 'Análise de dados, desenvolvimento de aplicativos e automações para melhoria de processos internos, com Python, PostgreSQL, Power BI e inteligência artificial.',
      en: 'Data analysis, application development and automation to improve internal processes, with Python, PostgreSQL, Power BI and artificial intelligence.',
    },
  },
]

export interface Principle {
  id: string
  title: Localized
  text: Localized
}

export const principles: Principle[] = [
  {
    id: 'clarity',
    title: { pt: 'Código legível', en: 'Readable code' },
    text: {
      pt: 'Estrutura modular, nomes claros e componentes reutilizáveis.',
      en: 'Modular structure, clear naming and reusable components.',
    },
  },
  {
    id: 'privacy',
    title: { pt: 'Privacidade em primeiro lugar', en: 'Privacy first' },
    text: {
      pt: 'Cuidado com dados sensíveis, credenciais e informações confidenciais.',
      en: 'Careful handling of sensitive data, credentials and confidential information.',
    },
  },
  {
    id: 'reliability',
    title: { pt: 'Automação confiável', en: 'Reliable automation' },
    text: {
      pt: 'Execuções rastreáveis, com logs e tratamento de erros.',
      en: 'Traceable executions, with logs and error handling.',
    },
  },
  {
    id: 'usability',
    title: { pt: 'Interfaces claras', en: 'Clear interfaces' },
    text: {
      pt: 'Experiência simples, responsiva e acessível.',
      en: 'Simple, responsive and accessible experience.',
    },
  },
]
