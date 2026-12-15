import { ChartColumn } from 'lucide-react'
import type { Project } from '@/types/project'
import { asset } from '@/utils/assets'

export const dashboardProject: Project = {
  slug: 'dashboard-executivo',
  category: 'dashboard',
  icon: ChartColumn,
  title: { pt: 'Dashboard Executivo', en: 'Executive Dashboard' },
  categoryLabel: { pt: 'Dashboards', en: 'Dashboards' },
  summary: {
    pt: 'Conceito de painel executivo com indicadores, gráficos e detalhamento, com filtros por período e categoria.',
    en: 'Concept of an executive panel with indicators, charts and drill-down, filtered by period and category.',
  },
  technologies: ['Python', 'Streamlit', 'Pandas', 'SQL'],
  problem: {
    pt: 'Gestores precisam acompanhar indicadores vindos de várias fontes, mas relatórios estáticos dificultam a visão geral e o aprofundamento.',
    en: 'Managers need to follow indicators from several sources, but static reports make the overview and drill-down difficult.',
  },
  solution: {
    pt: 'Um painel interativo consolida indicadores calculados de forma consistente, com gráficos, filtros por período e categoria e detalhamento em tabela.',
    en: 'An interactive panel consolidates consistently calculated indicators, with charts, period and category filters and a detail table.',
  },
  architecture: [
    {
      title: { pt: 'Fonte de dados', en: 'Data source' },
      description: { pt: 'SQL: consultas que fornecem a base de dados.', en: 'SQL: queries that provide the base data.' },
    },
    {
      title: { pt: 'Tratamento', en: 'Processing' },
      description: { pt: 'Pandas: limpeza, agregações e cálculo dos indicadores.', en: 'Pandas: cleaning, aggregations and indicator calculation.' },
    },
    {
      title: { pt: 'Painel', en: 'Panel' },
      description: { pt: 'Streamlit: filtros, KPIs e gráficos.', en: 'Streamlit: filters, KPIs and charts.' },
    },
    {
      title: { pt: 'Detalhamento', en: 'Drill-down' },
      description: { pt: 'Tabelas com os registros por trás de cada indicador.', en: 'Tables with the records behind each indicator.' },
    },
  ],
  features: {
    pt: [
      'KPIs interativos',
      'Gráficos de linha, barras e distribuição',
      'Filtros por período e categoria',
      'Tabela de detalhamento',
      'Cálculo único e consistente dos indicadores',
    ],
    en: [
      'Interactive KPIs',
      'Line, bar and distribution charts',
      'Period and category filters',
      'Detail table',
      'Single, consistent indicator calculation',
    ],
  },
  gallery: [
    {
      src: asset('images/projects/dashboard-executivo-1.svg'),
      alt: { pt: 'Ilustração de um painel com quatro indicadores, gráfico de barras e gráfico circular', en: 'Illustration of a panel with four indicators, a bar chart and a donut chart' },
      caption: { pt: 'Visão geral com KPIs', en: 'Overview with KPIs' },
    },
    {
      src: asset('images/projects/dashboard-executivo-2.svg'),
      alt: { pt: 'Ilustração de filtros acima de um gráfico de área com duas séries', en: 'Illustration of filters above an area chart with two series' },
      caption: { pt: 'Evolução por período', en: 'Evolution by period' },
    },
    {
      src: asset('images/projects/dashboard-executivo-3.svg'),
      alt: { pt: 'Ilustração de uma tabela de detalhamento com colunas coloridas', en: 'Illustration of a detail table with colored columns' },
      caption: { pt: 'Tabela de detalhamento', en: 'Detail table' },
    },
  ],
  challenges: {
    pt: [
      'Garantir que todos os indicadores usem as mesmas regras de cálculo',
      'Manter filtros, gráficos e tabelas sincronizados',
      'Preservar a performance em agregações sobre muitos registros',
    ],
    en: [
      'Ensuring all indicators use the same calculation rules',
      'Keeping filters, charts and tables in sync',
      'Preserving performance on aggregations over many records',
    ],
  },
  outcomes: {
    pt: [
      'Visão consolidada em uma única tela',
      'Indicadores consistentes entre gráficos e tabelas',
      'Navegação do resumo até o detalhe',
    ],
    en: [
      'Consolidated view on a single screen',
      'Indicators consistent across charts and tables',
      'Navigation from summary to detail',
    ],
  },
  snippet: {
    language: 'python',
    title: { pt: 'Indicadores e filtros (Pandas)', en: 'Indicators and filters (Pandas)' },
    code: `import pandas as pd


def filter_data(df: pd.DataFrame, start, end, category=None) -> pd.DataFrame:
    mask = df["date"].between(start, end)
    if category:
        mask &= df["category"] == category
    return df[mask]


def compute_kpis(df: pd.DataFrame) -> dict:
    total = float(df["value"].sum())
    count = int(len(df))
    return {
        "total": total,
        "count": count,
        "average": total / count if count else 0.0,
    }
`,
  },
}
