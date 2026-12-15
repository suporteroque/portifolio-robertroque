import { Database as DatabaseIcon, Drama, type LucideIcon } from 'lucide-react'
import type { IconType } from 'react-icons'
import {
  SiCss,
  SiDuckdb,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSelenium,
  SiSqlalchemy,
  SiStreamlit,
  SiTypescript,
} from 'react-icons/si'
import type { Localized } from '@/types/content'

export interface Technology {
  name: string
  icon: IconType | LucideIcon
  description: Localized
}

export interface TechnologyGroup {
  id: string
  title: Localized
  items: Technology[]
}

export const technologyGroups: TechnologyGroup[] = [
  {
    id: 'backend',
    title: { pt: 'Linguagem e back-end', en: 'Language and back-end' },
    items: [
      {
        name: 'Python',
        icon: SiPython,
        description: { pt: 'Linguagem principal para automação, dados e back-end.', en: 'Main language for automation, data and back-end.' },
      },
      {
        name: 'FastAPI',
        icon: SiFastapi,
        description: { pt: 'APIs REST rápidas, tipadas e documentadas.', en: 'Fast, typed and documented REST APIs.' },
      },
      {
        name: 'Streamlit',
        icon: SiStreamlit,
        description: { pt: 'Interfaces e painéis de dados em Python.', en: 'Data interfaces and dashboards in Python.' },
      },
    ],
  },
  {
    id: 'data',
    title: { pt: 'Dados e bancos', en: 'Data and databases' },
    items: [
      {
        name: 'PostgreSQL',
        icon: SiPostgresql,
        description: { pt: 'Banco relacional para modelagem e consultas.', en: 'Relational database for modeling and queries.' },
      },
      {
        name: 'DuckDB',
        icon: SiDuckdb,
        description: { pt: 'Consultas analíticas rápidas em arquivos e DataFrames.', en: 'Fast analytical queries over files and DataFrames.' },
      },
      {
        name: 'SQL',
        icon: DatabaseIcon,
        description: { pt: 'Consultas, junções e agregações para análise de dados.', en: 'Queries, joins and aggregations for data analysis.' },
      },
      {
        name: 'Pandas',
        icon: SiPandas,
        description: { pt: 'Tratamento, limpeza e transformação de dados.', en: 'Data cleaning, handling and transformation.' },
      },
      {
        name: 'SQLAlchemy',
        icon: SiSqlalchemy,
        description: { pt: 'Acesso a bancos de dados com ORM e SQL.', en: 'Database access with ORM and SQL.' },
      },
    ],
  },
  {
    id: 'automation',
    title: { pt: 'Automação', en: 'Automation' },
    items: [
      {
        name: 'Selenium',
        icon: SiSelenium,
        description: { pt: 'Automação de navegador e testes de interface.', en: 'Browser automation and UI testing.' },
      },
      {
        name: 'Playwright',
        icon: Drama,
        description: { pt: 'Automação moderna e confiável de navegadores.', en: 'Modern and reliable browser automation.' },
      },
    ],
  },
  {
    id: 'frontend',
    title: { pt: 'Front-end', en: 'Front-end' },
    items: [
      {
        name: 'React',
        icon: SiReact,
        description: { pt: 'Interfaces interativas baseadas em componentes.', en: 'Interactive component-based interfaces.' },
      },
      {
        name: 'TypeScript',
        icon: SiTypescript,
        description: { pt: 'Tipagem estática para código mais seguro.', en: 'Static typing for safer code.' },
      },
      {
        name: 'HTML',
        icon: SiHtml5,
        description: { pt: 'Marcação semântica e acessível.', en: 'Semantic and accessible markup.' },
      },
      {
        name: 'CSS',
        icon: SiCss,
        description: { pt: 'Layouts responsivos e estilização moderna.', en: 'Responsive layouts and modern styling.' },
      },
    ],
  },
  {
    id: 'tools',
    title: { pt: 'Versionamento', en: 'Version control' },
    items: [
      {
        name: 'Git',
        icon: SiGit,
        description: { pt: 'Controle de versão e histórico de mudanças.', en: 'Version control and change history.' },
      },
      {
        name: 'GitHub',
        icon: SiGithub,
        description: { pt: 'Hospedagem de código, colaboração e publicação.', en: 'Code hosting, collaboration and publishing.' },
      },
    ],
  },
]
