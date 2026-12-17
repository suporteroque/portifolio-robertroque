import { Calculator } from 'lucide-react'
import { l, ls } from '@/data/projects/helpers'
import type { Project } from '@/types/project'

export const calculationApp: Project = {
  slug: 'apuracao-e-calculos-em-lote',
  category: 'data',
  icon: Calculator,
  title: l('Apuração de Dados e Aplicação Web de Cálculos', 'Data Computation Pipeline and Web Calculation App'),
  categoryLabel: l('Integração de dados', 'Data integration'),
  summary: l(
    'Pipeline Pandas/NumPy que consolida dados, aplica regras configuráveis e exporta resultados, e uma aplicação web (React, TypeScript e FastAPI) para novos cálculos, lotes, histórico e administração.',
    'Pandas/NumPy pipeline that consolidates data, applies configurable rules and exports results, and a web application (React, TypeScript and FastAPI) for new calculations, batches, history and administration.',
  ),
  technologies: ['Python', 'Pandas', 'NumPy', 'React', 'TypeScript', 'FastAPI'],
  problem: l(
    'Cálculos baseados em muitas regras e em dados de várias origens eram difíceis de repetir e de auditar, especialmente em volume.',
    'Calculations based on many rules and data from several sources were hard to repeat and audit, especially at volume.',
  ),
  solution: l(
    'O pipeline separa configuração, carregamento, cálculo, ajustes, processamento e exportação, coordenados por um módulo principal e com registro de eventos. A aplicação web expõe a lógica via API FastAPI e oferece telas de login, novo cálculo, resultado em abas, processamento em lote, histórico e administração.',
    'The pipeline separates configuration, loading, calculation, adjustments, processing and export, coordinated by a main module with event logging. The web app exposes the logic through a FastAPI API and offers screens for login, new calculation, tabbed results, batch processing, history and administration.',
  ),
  architecture: [
    { title: l('Configuração e carga', 'Configuration and loading'), description: l('Regras centralizadas e carregamento dos dados de origem.', 'Centralized rules and loading of source data.') },
    { title: l('Cálculo e ajustes', 'Calculation and adjustments'), description: l('Pandas/NumPy aplicam as regras e os ajustes por etapa.', 'Pandas/NumPy apply the rules and adjustments per stage.') },
    { title: l('API', 'API'), description: l('FastAPI expõe cálculo, lote e histórico.', 'FastAPI exposes calculation, batch and history.') },
    { title: l('Aplicação web', 'Web app'), description: l('React + TypeScript: login, resultados em abas, lote e administração.', 'React + TypeScript: login, tabbed results, batch and administration.') },
  ],
  features: ls(
    ['Regras de cálculo configuráveis', 'Resultado em abas com gráfico de barras', 'Processamento em lote', 'Histórico de cálculos', 'Área administrativa e autenticação'],
    ['Configurable calculation rules', 'Tabbed result with bar chart', 'Batch processing', 'Calculation history', 'Administration area and authentication'],
  ),
  screens: [
    {
      id: 'resultado',
      kind: 'dashboard',
      windowTitle: l('Resultado do cálculo', 'Calculation result'),
      caption: l('Resumo e gráfico por componente (dados fictícios)', 'Summary and chart per component (fictitious data)'),
      alt: l('Três indicadores e um gráfico de barras por componente do cálculo', 'Three indicators and a bar chart by calculation component'),
      kpis: [
        { label: l('Total', 'Total'), value: '1.250,00' },
        { label: l('Componentes', 'Components'), value: '6' },
        { label: l('Ajustes', 'Adjustments'), value: '2' },
      ],
      bars: [320, 280, 210, 190, 150, 100],
      barsLabel: l('Valor por componente', 'Value per component'),
    },
    {
      id: 'lote',
      kind: 'table',
      windowTitle: l('Processamento em lote', 'Batch processing'),
      caption: l('Itens do lote e situação', 'Batch items and status'),
      alt: l('Tabela com item, resultado e situação de cada cálculo do lote', 'Table with item, result and status of each batch calculation'),
      columns: ls(['Item', 'Resultado', 'Situação'], ['Item', 'Result', 'Status']),
      rows: [
        ['CALC-001', '1.250,00', 'CONCLUÍDO'],
        ['CALC-002', '980,50', 'CONCLUÍDO'],
        ['CALC-003', '—', 'ERRO'],
        ['CALC-004', '1.410,00', 'EM FILA'],
      ],
      statusColumn: { index: 2, tones: { CONCLUÍDO: 'ok', ERRO: 'err', 'EM FILA': 'muted' } },
    },
    {
      id: 'etapas',
      kind: 'flow',
      windowTitle: l('Pipeline', 'Pipeline'),
      caption: l('Etapas do processamento', 'Processing stages'),
      alt: l('Etapas do pipeline: configuração, carga, cálculo, ajustes e exportação', 'Pipeline stages: configuration, loading, calculation, adjustments and export'),
      steps: [
        { label: l('Configuração', 'Configuration'), state: 'done' },
        { label: l('Carga dos dados', 'Data loading'), state: 'done' },
        { label: l('Cálculo', 'Calculation'), state: 'done' },
        { label: l('Ajustes', 'Adjustments'), state: 'active' },
        { label: l('Exportação', 'Export'), state: 'pending' },
      ],
    },
  ],
  challenges: ls(
    ['Manter regras em configuração, e não espalhadas no código', 'Tornar o cálculo repetível e auditável', 'Separar claramente pipeline, API e interface'],
    ['Keeping rules in configuration rather than scattered in code', 'Making calculations repeatable and auditable', 'Clearly separating pipeline, API and interface'],
  ),
  outcomes: ls(
    ['Cálculos repetíveis e consultáveis', 'Processamento em volume com histórico', 'Regras ajustáveis sem reescrever o código'],
    ['Repeatable, queryable calculations', 'High-volume processing with history', 'Rules adjustable without rewriting code'],
  ),
  snippet: {
    language: 'python',
    title: l('Regras configuráveis com Pandas', 'Configurable rules with Pandas'),
    code: `import pandas as pd

RULES = {"alpha": 0.10, "beta": 0.05}   # kept in configuration, not in code


def apply_rules(df: pd.DataFrame) -> pd.DataFrame:
    out = df.copy()
    out["adjustment"] = out["base"] * out["kind"].map(RULES).fillna(0.0)
    out["total"] = out["base"] + out["adjustment"]
    return out
`,
  },
  demos: ['integracao-de-dados'],
}
