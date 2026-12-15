import { Database } from 'lucide-react'
import type { Project } from '@/types/project'
import { asset } from '@/utils/assets'

export const dataIntegrationProject: Project = {
  slug: 'integracao-de-dados',
  category: 'data-integration',
  icon: Database,
  title: { pt: 'Integração e Processamento de Dados', en: 'Data Integration and Processing' },
  categoryLabel: { pt: 'Integração de dados', en: 'Data integration' },
  summary: {
    pt: 'Conceito de pipeline de extração, validação e transformação de dados, com relatório de qualidade do processamento.',
    en: 'Concept of a data extraction, validation and transformation pipeline, with a processing quality report.',
  },
  technologies: ['Python', 'Pandas', 'DuckDB', 'PostgreSQL'],
  problem: {
    pt: 'Dados vindos de fontes diferentes chegam em formatos distintos e com inconsistências, o que dificulta análises confiáveis.',
    en: 'Data coming from different sources arrives in distinct formats with inconsistencies, making reliable analysis difficult.',
  },
  solution: {
    pt: 'Um pipeline extrai os dados, aplica regras de qualidade, transforma e padroniza as informações e gera um relatório do processamento.',
    en: 'A pipeline extracts the data, applies quality rules, transforms and standardizes the information and generates a processing report.',
  },
  architecture: [
    {
      title: { pt: 'Extração', en: 'Extraction' },
      description: { pt: 'Python: leitura de arquivos e fontes de entrada.', en: 'Python: reading files and input sources.' },
    },
    {
      title: { pt: 'Validação', en: 'Validation' },
      description: { pt: 'Pandas: verificação de tipos, nulos e duplicidades.', en: 'Pandas: checks for types, nulls and duplicates.' },
    },
    {
      title: { pt: 'Transformação', en: 'Transformation' },
      description: { pt: 'DuckDB: padronização e consultas SQL analíticas.', en: 'DuckDB: standardization and analytical SQL queries.' },
    },
    {
      title: { pt: 'Carga e relatório', en: 'Load and report' },
      description: { pt: 'PostgreSQL: gravação do resultado e resumo de qualidade.', en: 'PostgreSQL: result storage and quality summary.' },
    },
  ],
  features: {
    pt: [
      'Pipeline em etapas com progresso',
      'Regras de validação configuráveis',
      'Comparação antes e depois',
      'Relatório de qualidade do processamento',
      'Registro das linhas rejeitadas',
    ],
    en: [
      'Step-based pipeline with progress',
      'Configurable validation rules',
      'Before and after comparison',
      'Processing quality report',
      'Record of rejected rows',
    ],
  },
  gallery: [
    {
      src: asset('images/projects/integracao-de-dados-1.svg'),
      alt: { pt: 'Ilustração de um pipeline com quatro etapas conectadas e barra de progresso', en: 'Illustration of a pipeline with four connected stages and a progress bar' },
      caption: { pt: 'Etapas do pipeline', en: 'Pipeline stages' },
    },
    {
      src: asset('images/projects/integracao-de-dados-2.svg'),
      alt: { pt: 'Ilustração de duas tabelas lado a lado, antes e depois, com linhas destacadas', en: 'Illustration of two tables side by side, before and after, with highlighted rows' },
      caption: { pt: 'Comparação antes e depois', en: 'Before and after comparison' },
    },
    {
      src: asset('images/projects/integracao-de-dados-3.svg'),
      alt: { pt: 'Ilustração de um relatório com medidor, indicadores e tabela', en: 'Illustration of a report with a gauge, indicators and a table' },
      caption: { pt: 'Relatório de qualidade', en: 'Quality report' },
    },
  ],
  challenges: {
    pt: [
      'Tratar formatos e codificações diferentes',
      'Definir regras de validação claras e auditáveis',
      'Reprocessar com segurança sem duplicar dados',
    ],
    en: [
      'Handling different formats and encodings',
      'Defining clear, auditable validation rules',
      'Reprocessing safely without duplicating data',
    ],
  },
  outcomes: {
    pt: [
      'Dados padronizados e prontos para análise',
      'Problemas de qualidade visíveis e rastreáveis',
      'Processamento reprodutível',
    ],
    en: [
      'Standardized data ready for analysis',
      'Visible, traceable quality issues',
      'Reproducible processing',
    ],
  },
  snippet: {
    language: 'python',
    title: { pt: 'Validação e limpeza com SQL (DuckDB)', en: 'Validation and cleaning with SQL (DuckDB)' },
    code: `import duckdb
import pandas as pd

raw = pd.DataFrame({"id": [1, 2, 2, 3], "value": ["10", "x", "x", "30"]})

clean = duckdb.sql("""
    SELECT DISTINCT id, TRY_CAST(value AS INTEGER) AS value
    FROM raw
    WHERE TRY_CAST(value AS INTEGER) IS NOT NULL
""").df()

rejected = len(raw.drop_duplicates()) - len(clean)
print(f"valid={len(clean)} rejected={rejected}")
`,
  },
}
