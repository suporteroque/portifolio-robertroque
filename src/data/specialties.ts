import { Bot, ChartColumn, Database, Globe, type LucideIcon } from 'lucide-react'
import type { Localized } from '@/types/content'

export interface Specialty {
  id: string
  icon: LucideIcon
  title: Localized
  description: Localized
  highlights: Localized<string[]>
}

export const specialties: Specialty[] = [
  {
    id: 'automation',
    icon: Bot,
    title: { pt: 'Automação com Python', en: 'Python automation' },
    description: {
      pt: 'Rotinas em Python com Selenium e Playwright para automatizar tarefas repetitivas, com registro de logs e tratamento de falhas.',
      en: 'Python routines with Selenium and Playwright to automate repetitive tasks, with logging and error handling.',
    },
    highlights: {
      pt: [
        'Automação de navegador com Selenium e Playwright',
        'Execução em etapas, com logs e tratamento de exceções',
        'Scripts organizados e reutilizáveis',
      ],
      en: [
        'Browser automation with Selenium and Playwright',
        'Step-based execution with logs and exception handling',
        'Organized, reusable scripts',
      ],
    },
  },
  {
    id: 'web',
    icon: Globe,
    title: { pt: 'Sistemas web', en: 'Web systems' },
    description: {
      pt: 'Aplicações com APIs em FastAPI, interfaces em Streamlit e front-end em React e TypeScript.',
      en: 'Applications with FastAPI APIs, Streamlit interfaces and React and TypeScript front-ends.',
    },
    highlights: {
      pt: [
        'APIs REST com FastAPI',
        'Interfaces de dados com Streamlit',
        'Front-end com React, TypeScript, HTML e CSS',
      ],
      en: [
        'REST APIs with FastAPI',
        'Data interfaces with Streamlit',
        'Front-end with React, TypeScript, HTML and CSS',
      ],
    },
  },
  {
    id: 'data',
    icon: Database,
    title: { pt: 'Integração e tratamento de dados', en: 'Data integration and processing' },
    description: {
      pt: 'Pipelines de extração, validação e transformação de dados com Pandas, DuckDB e SQL.',
      en: 'Extraction, validation and transformation pipelines with Pandas, DuckDB and SQL.',
    },
    highlights: {
      pt: [
        'Extração e padronização de dados de diferentes fontes',
        'Validação e tratamento de inconsistências',
        'Transformações reprodutíveis com Pandas e DuckDB',
      ],
      en: [
        'Extraction and standardization of data from different sources',
        'Validation and handling of inconsistencies',
        'Reproducible transformations with Pandas and DuckDB',
      ],
    },
  },
  {
    id: 'dashboards',
    icon: ChartColumn,
    title: { pt: 'Bancos de dados e dashboards', en: 'Databases and dashboards' },
    description: {
      pt: 'Modelagem e consultas em PostgreSQL e SQL, com painéis para análise e acompanhamento de indicadores.',
      en: 'Modeling and querying with PostgreSQL and SQL, plus dashboards for analysis and indicator tracking.',
    },
    highlights: {
      pt: [
        'Modelagem relacional e consultas SQL',
        'Acesso a dados com SQLAlchemy',
        'Painéis com indicadores e gráficos',
      ],
      en: [
        'Relational modeling and SQL queries',
        'Data access with SQLAlchemy',
        'Dashboards with indicators and charts',
      ],
    },
  },
]
