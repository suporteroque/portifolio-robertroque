import {
  AppWindow,
  ChartColumn,
  Database as DatabaseIcon,
  Drama,
  FileText,
  Monitor,
  Package,
  Sheet,
  Terminal,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import type { IconType } from 'react-icons'
import {
  SiCss,
  SiDuckdb,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJsonwebtokens,
  SiNumpy,
  SiPandas,
  SiPlotly,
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
      {
        name: 'NiceGUI',
        icon: AppWindow,
        description: { pt: 'Interfaces web em Python para controlar e monitorar automações.', en: 'Python web interfaces to control and monitor automations.' },
      },
      {
        name: 'Tkinter',
        icon: Monitor,
        description: { pt: 'Aplicativos desktop com execução em segundo plano.', en: 'Desktop apps with background execution.' },
      },
      {
        name: 'JWT',
        icon: SiJsonwebtokens,
        description: { pt: 'Autenticação por token em APIs.', en: 'Token-based authentication in APIs.' },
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
      {
        name: 'NumPy',
        icon: SiNumpy,
        description: { pt: 'Cálculo numérico vetorizado.', en: 'Vectorized numerical computing.' },
      },
      {
        name: 'Plotly',
        icon: SiPlotly,
        description: { pt: 'Gráficos interativos para painéis analíticos.', en: 'Interactive charts for analytical dashboards.' },
      },
      {
        name: 'openpyxl',
        icon: Sheet,
        description: { pt: 'Leitura e geração de planilhas Excel.', en: 'Reading and generating Excel workbooks.' },
      },
      {
        name: 'PyMuPDF',
        icon: FileText,
        description: { pt: 'Extração de texto e dados de documentos PDF.', en: 'Text and data extraction from PDF documents.' },
      },
      {
        name: 'Power BI',
        icon: ChartColumn,
        description: { pt: 'Relatórios e painéis para acompanhamento de indicadores.', en: 'Reports and dashboards to track indicators.' },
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
      {
        name: 'py3270',
        icon: Terminal,
        description: { pt: 'Automação de sistemas legados por emulação de terminal 3270.', en: 'Legacy-system automation through 3270 terminal emulation.' },
      },
      {
        name: 'Windows COM',
        icon: Monitor,
        description: { pt: 'Automação de aplicativos Office no Windows.', en: 'Office application automation on Windows.' },
      },
      {
        name: 'PyInstaller',
        icon: Package,
        description: { pt: 'Empacotamento de ferramentas Python em executáveis.', en: 'Packaging Python tools as executables.' },
      },
      {
        name: 'Power Automate',
        icon: Workflow,
        description: { pt: 'Fluxos automatizados de baixo código.', en: 'Low-code automated flows.' },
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
