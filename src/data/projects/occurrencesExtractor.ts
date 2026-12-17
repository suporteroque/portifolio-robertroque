import { Package } from 'lucide-react'
import { l, ls } from '@/data/projects/helpers'
import type { Project } from '@/types/project'

export const occurrencesExtractor: Project = {
  slug: 'extracao-de-ocorrencias-em-lote',
  category: 'automation',
  icon: Package,
  title: l('Extração de Ocorrências em Lote (Aplicativo CLI)', 'Batch Occurrence Extraction (CLI App)'),
  categoryLabel: l('Automação', 'Automation'),
  summary: l(
    'Aplicativo de linha de comando, empacotado como executável Windows, que consulta um sistema legado por terminal 3270 para vários itens e períodos e gera uma planilha consolidada com detalhes e resumo.',
    'Command-line application, packaged as a Windows executable, that queries a legacy system through a 3270 terminal for several items and periods and produces a consolidated spreadsheet with details and summary.',
  ),
  technologies: ['Python', 'py3270', 'openpyxl', 'PyInstaller'],
  problem: l(
    'Coletar ocorrências de muitos itens em períodos distintos exigia repetir a mesma consulta manualmente e consolidar os resultados à mão.',
    'Collecting occurrences for many items across different periods meant repeating the same query manually and consolidating the results by hand.',
  ),
  solution: l(
    'Um aplicativo CLI cria ou lê um modelo de entrada, valida e deduplica os itens, abre a sessão 3270, consulta cada item percorrendo as páginas e salva o resultado por item. A planilha final traz uma aba de detalhes e uma de resumo, e a execução pode ser retomada.',
    'A CLI app creates or reads an input template, validates and deduplicates items, opens the 3270 session, queries each item walking through the pages and saves the result per item. The final spreadsheet has a details sheet and a summary sheet, and the run can be resumed.',
  ),
  architecture: [
    { title: l('CLI', 'CLI'), description: l('argparse: parâmetros, validação de períodos e identificadores.', 'argparse: parameters, period and identifier validation.') },
    { title: l('Terminal', 'Terminal'), description: l('Módulo de sessão e navegação 3270.', '3270 session and navigation module.') },
    { title: l('Telas', 'Screens'), description: l('Interpretação do texto das telas e captura para depuração.', 'Screen text parsing and capture for debugging.') },
    { title: l('Planilhas', 'Spreadsheets'), description: l('openpyxl: modelo de entrada e planilha final com abas.', 'openpyxl: input template and final multi-sheet workbook.') },
  ],
  features: ls(
    ['Validação de períodos e identificadores', 'Prevenção de duplicidades e verificação de divergências', 'Salvamento por item e retomada', 'Captura de telas para depuração', 'Empacotamento em executável (PyInstaller)'],
    ['Validation of periods and identifiers', 'Duplicate prevention and mismatch checks', 'Per-item saving and resume', 'Screen capture for debugging', 'Packaging as an executable (PyInstaller)'],
  ),
  screens: [
    {
      id: 'cli',
      kind: 'terminal',
      style: 'console',
      windowTitle: l('extrator.exe', 'extractor.exe'),
      caption: l('Execução do aplicativo em linha de comando', 'Command-line application run'),
      alt: l('Console exibindo os parâmetros, o progresso por item e a contagem final', 'Console showing parameters, per-item progress and the final count'),
      lines: [
        { text: '> extrator.exe --entrada modelo.xlsx --retomar', tone: 'info' },
        { text: 'itens validos: 30 (2 duplicados descartados)', tone: 'warn' },
        { text: '[01/30] ITEM-001 periodo 01/2025-03/2025 ... 4 linhas', tone: 'ok' },
        { text: '[02/30] ITEM-002 periodo 01/2025-03/2025 ... 0 linhas', tone: 'muted' },
        { text: '[03/30] ITEM-003 periodo 01/2025-03/2025 ... 7 linhas', tone: 'ok' },
        { text: 'concluido: 30 itens, 112 linhas', tone: 'info' },
      ],
    },
    {
      id: 'resumo',
      kind: 'table',
      windowTitle: l('resultado.xlsx · aba Resumo', 'result.xlsx · Summary sheet'),
      caption: l('Resumo por item', 'Summary per item'),
      alt: l('Tabela com item, quantidade de linhas, estado e horário de cada consulta', 'Table with item, number of rows, state and time of each query'),
      columns: ls(['Item', 'Linhas', 'Estado', 'Horário'], ['Item', 'Rows', 'State', 'Time']),
      rows: [
        ['ITEM-001', '4', 'OK', '10:02'],
        ['ITEM-002', '0', 'VAZIO', '10:03'],
        ['ITEM-003', '7', 'OK', '10:05'],
        ['ITEM-004', '—', 'ERRO', '10:06'],
      ],
      statusColumn: { index: 2, tones: { OK: 'ok', VAZIO: 'muted', ERRO: 'err' } },
    },
  ],
  challenges: ls(
    ['Validar entradas antes de abrir a sessão do terminal', 'Distribuir a ferramenta como executável simples de usar', 'Retomar uma coleta longa sem duplicar resultados'],
    ['Validating inputs before opening the terminal session', 'Distributing the tool as an easy-to-use executable', 'Resuming a long collection without duplicating results'],
  ),
  outcomes: ls(
    ['Coleta consolidada em uma única planilha', 'Ferramenta utilizável por quem não programa', 'Execuções retomáveis e com menos erros de digitação'],
    ['Collection consolidated in a single spreadsheet', 'A tool usable by non-programmers', 'Resumable runs with fewer typing errors'],
  ),
  snippet: {
    language: 'python',
    title: l('CLI com argparse', 'CLI with argparse'),
    code: `import argparse


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="Batch extractor (demo)")
    parser.add_argument("--input", required=True, help="input workbook")
    parser.add_argument("--resume", action="store_true", help="skip finished items")
    parser.add_argument("--max-pages", type=int, default=20)
    return parser


if __name__ == "__main__":
    args = build_parser().parse_args()
    print(f"input={args.input} resume={args.resume} max_pages={args.max_pages}")
`,
  },
}
