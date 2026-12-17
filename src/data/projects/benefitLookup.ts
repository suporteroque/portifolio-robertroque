import { FileSearch } from 'lucide-react'
import { l, ls } from '@/data/projects/helpers'
import type { Project } from '@/types/project'

export const benefitLookup: Project = {
  slug: 'consulta-automatizada-de-concessoes',
  category: 'automation',
  icon: FileSearch,
  title: l('Consulta Automatizada de Registros em Lote', 'Batch Record Lookup Automation'),
  categoryLabel: l('Automação', 'Automation'),
  summary: l(
    'RPA que lê uma planilha de entrada, consulta cada item em um sistema legado por terminal 3270 e grava os dados extraídos em CSV e relatório, podendo retomar execuções anteriores.',
    'RPA that reads an input spreadsheet, looks up each item in a legacy system through a 3270 terminal and writes the extracted data to CSV and a report, able to resume earlier runs.',
  ),
  technologies: ['Python', 'py3270', 'openpyxl'],
  problem: l(
    'Conferir, uma a uma, informações de uma longa lista de itens em um sistema legado consumia muito tempo e dependia de atenção constante.',
    'Checking information for a long list of items one by one in a legacy system took a lot of time and demanded constant attention.',
  ),
  solution: l(
    'O script lê a lista em planilha, abre a sessão do terminal (com login feito pela pessoa responsável), pesquisa item por item, extrai os campos relevantes da primeira ocorrência e grava CSV e relatório. Se interrompido, retoma do que já foi concluído.',
    'The script reads the list from a spreadsheet, opens the terminal session (with login done by the responsible person), searches item by item, extracts the relevant fields of the first occurrence and writes CSV and a report. If interrupted, it resumes from what is already done.',
  ),
  architecture: [
    { title: l('Entrada', 'Input'), description: l('Leitura da planilha com openpyxl.', 'Reading the spreadsheet with openpyxl.') },
    { title: l('Sessão 3270', '3270 session'), description: l('Emulador e login assistido; reinício de sessão previsto.', 'Emulator and assisted login; session restart supported.') },
    { title: l('Consulta e leitura', 'Lookup and reading'), description: l('Validação de telas e transições; extração por posição.', 'Screen and transition validation; position-based extraction.') },
    { title: l('Saídas', 'Outputs'), description: l('CSV por execução e relatório com totais por resultado.', 'CSV per run and a report with totals per outcome.') },
  ],
  features: ls(
    ['Processamento em lote a partir de planilha', 'Retomada por CSV de uma execução anterior', 'Limite de páginas e de registros para testes', 'Modo de depuração', 'Relatório com contagem por resultado'],
    ['Batch processing from a spreadsheet', 'Resuming from the CSV of a previous run', 'Page and record limits for testing', 'Debug mode', 'Report with count per outcome'],
  ),
  screens: [
    {
      id: 'console',
      kind: 'terminal',
      style: 'console',
      windowTitle: l('Execução em lote', 'Batch run'),
      caption: l('Progresso do lote (dados fictícios)', 'Batch progress (fictitious data)'),
      alt: l('Console com progresso item a item e uma mensagem de retomada', 'Console with item-by-item progress and a resume message'),
      lines: [
        { text: 'entrada: 120 itens (planilha)', tone: 'info' },
        { text: 'retomando: 45 itens ja concluidos', tone: 'warn' },
        { text: '[046/120] ITEM-046 ... encontrado', tone: 'ok' },
        { text: '[047/120] ITEM-047 ... nao encontrado', tone: 'muted' },
        { text: '[048/120] ITEM-048 ... encontrado', tone: 'ok' },
        { text: 'sessao ativa; salvando parcial', tone: 'info' },
      ],
    },
    {
      id: 'csv',
      kind: 'table',
      windowTitle: l('resultado.csv', 'result.csv'),
      caption: l('Saída tabular com status por item', 'Tabular output with status per item'),
      alt: l('Tabela com item, natureza, data e status', 'Table with item, type, date and status'),
      columns: ls(['Item', 'Natureza', 'Data', 'Status'], ['Item', 'Type', 'Date', 'Status']),
      rows: [
        ['ITEM-046', 'Tipo A', '12/03', 'ENCONTRADO'],
        ['ITEM-047', '—', '—', 'SEM REGISTRO'],
        ['ITEM-048', 'Tipo B', '02/06', 'ENCONTRADO'],
        ['ITEM-049', 'Tipo A', '28/09', 'ENCONTRADO'],
      ],
      statusColumn: { index: 3, tones: { ENCONTRADO: 'ok', 'SEM REGISTRO': 'muted' } },
    },
    {
      id: 'relatorio',
      kind: 'dashboard',
      windowTitle: l('Relatório da execução', 'Run report'),
      caption: l('Totais por resultado', 'Totals per outcome'),
      alt: l('Três indicadores (lidos, encontrados e sem registro) e um gráfico de barras por resultado', 'Three indicators (read, found and no record) and a bar chart by outcome'),
      kpis: [
        { label: l('Lidos', 'Read'), value: '120' },
        { label: l('Encontrados', 'Found'), value: '97' },
        { label: l('Sem registro', 'No record'), value: '23' },
      ],
      bars: [97, 23, 8],
      barsLabel: l('Itens por resultado', 'Items per outcome'),
    },
  ],
  challenges: ls(
    ['Manter a sessão do terminal estável em execuções longas', 'Validar cada tela antes de agir', 'Permitir retomar sem repetir consultas já feitas'],
    ['Keeping the terminal session stable in long runs', 'Validating each screen before acting', 'Allowing resume without repeating lookups already done'],
  ),
  outcomes: ls(
    ['Conferência em lote sem digitação repetida', 'Execuções interrompíveis e retomáveis', 'Resultados padronizados para análise posterior'],
    ['Batch checking without repeated typing', 'Interruptible, resumable runs', 'Standardized results for later analysis'],
  ),
  snippet: {
    language: 'python',
    title: l('Retomada de execução por CSV', 'Resuming a run from CSV'),
    code: `import csv
from pathlib import Path


def pending_items(items: list[str], output: Path) -> list[str]:
    """Skip items already written to the output CSV (resume support)."""
    done: set[str] = set()
    if output.exists():
        with output.open(newline="", encoding="utf-8") as fh:
            done = {row["item"] for row in csv.DictReader(fh)}
    return [item for item in items if item not in done]
`,
  },
}
