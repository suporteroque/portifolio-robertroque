import { Terminal } from 'lucide-react'
import { l, ls } from '@/data/projects/helpers'
import type { Project } from '@/types/project'

export const terminalExtraction: Project = {
  slug: 'extracao-em-terminal-legado',
  category: 'automation',
  icon: Terminal,
  title: l('Extração de Dados em Terminal Legado', 'Data Extraction from a Legacy Terminal'),
  categoryLabel: l('Automação', 'Automation'),
  summary: l(
    'Automação que opera um sistema legado por emulação de terminal 3270: navega nas telas, lê os resultados página a página e consolida tudo em CSV, com recuperação de falhas.',
    'Automation that drives a legacy system through 3270 terminal emulation: it navigates the screens, reads results page by page and consolidates everything into CSV, with failure recovery.',
  ),
  technologies: ['Python', 'py3270'],
  problem: l(
    'Consultas repetitivas em um sistema legado de terminal, sem API, precisavam ser feitas manualmente por localidade e período, tela por tela.',
    'Repetitive queries in a legacy terminal system, with no API, had to be done manually by location and period, screen by screen.',
  ),
  solution: l(
    'Um script Python conecta ao emulador 3270, navega até a consulta, informa os parâmetros, interpreta o texto de cada tela, percorre as páginas até detectar a última e grava os resultados deduplicados em CSV, com um relatório final.',
    'A Python script connects to the 3270 emulator, navigates to the query, enters the parameters, parses the text of each screen, walks through pages until it detects the last one and writes deduplicated results to CSV, with a final report.',
  ),
  architecture: [
    { title: l('Sessão', 'Session'), description: l('Inicia o emulador e controla a conexão e os desbloqueios do terminal.', 'Starts the emulator and manages the connection and terminal unlocks.') },
    { title: l('Navegação', 'Navigation'), description: l('Envia teclas e campos, aguardando o terminal liberar entrada.', 'Sends keys and fields, waiting for the terminal to accept input.') },
    { title: l('Leitura de tela', 'Screen reading'), description: l('Lê snapshots ASCII e extrai campos por posição.', 'Reads ASCII snapshots and extracts fields by position.') },
    { title: l('Consolidação', 'Consolidation'), description: l('Deduplica, grava CSV e gera o relatório da execução.', 'Deduplicates, writes CSV and produces the run report.') },
  ],
  features: ls(
    ['Paginação automática até a última tela', 'Recuperação de sessão após falhas', 'Deduplicação dos resultados', 'Mensagens de progresso e relatório consolidado'],
    ['Automatic pagination up to the last screen', 'Session recovery after failures', 'Result deduplication', 'Progress messages and consolidated report'],
  ),
  screens: [
    {
      id: 'terminal',
      kind: 'terminal',
      style: 'mainframe',
      windowTitle: l('Emulador 3270 (tela recriada)', '3270 emulator (recreated screen)'),
      caption: l('Tela de terminal com resultados paginados (dados fictícios)', 'Terminal screen with paginated results (fictitious data)'),
      alt: l('Tela de terminal em verde sobre preto listando datas e descrições fictícias', 'Green-on-black terminal screen listing fictitious dates and descriptions'),
      lines: [
        { text: 'CONSULTA DE CALENDARIO              PAG 01/03' },
        { text: '' },
        { text: 'LOCALIDADE: LOCAL-001      ANO: 2025' },
        { text: '' },
        { text: '  DATA        DESCRICAO' },
        { text: '  01/01/2025  EVENTO FICTICIO A' },
        { text: '  15/03/2025  EVENTO FICTICIO B' },
        { text: '  21/04/2025  EVENTO FICTICIO C' },
        { text: '' },
        { text: 'PF7=ANT  PF8=PROX  PF3=SAIR' },
      ],
    },
    {
      id: 'saida',
      kind: 'table',
      windowTitle: l('saida_consolidada.csv', 'consolidated_output.csv'),
      caption: l('Resultado consolidado e deduplicado', 'Consolidated, deduplicated result'),
      alt: l('Tabela com localidade, ano, data e descrição de cada item coletado', 'Table with location, year, date and description of each collected item'),
      columns: ls(['Localidade', 'Ano', 'Data', 'Descrição'], ['Location', 'Year', 'Date', 'Description']),
      rows: [
        ['LOCAL-001', '2025', '01/01', 'Evento fictício A'],
        ['LOCAL-001', '2025', '15/03', 'Evento fictício B'],
        ['LOCAL-001', '2025', '21/04', 'Evento fictício C'],
        ['LOCAL-002', '2025', '01/01', 'Evento fictício A'],
      ],
    },
    {
      id: 'execucao',
      kind: 'terminal',
      style: 'console',
      windowTitle: l('Execução', 'Run'),
      caption: l('Progresso e recuperação de sessão', 'Progress and session recovery'),
      alt: l('Linhas de progresso por localidade, com uma sessão reiniciada após falha', 'Progress lines per location, with a session restarted after a failure'),
      lines: [
        { text: 'localidade=LOCAL-001 pagina=1 itens=3', tone: 'ok' },
        { text: 'localidade=LOCAL-001 pagina=2 itens=3', tone: 'ok' },
        { text: 'ultima pagina detectada', tone: 'info' },
        { text: 'localidade=LOCAL-002 terminal bloqueado', tone: 'err' },
        { text: 'sessao reiniciada; retomando', tone: 'warn' },
        { text: 'total=14 duplicados_removidos=2', tone: 'info' },
      ],
    },
  ],
  challenges: ls(
    ['Aguardar o desbloqueio do terminal antes de cada ação', 'Reconhecer a última página sem uma indicação explícita', 'Recuperar a sessão sem perder o que já foi coletado'],
    ['Waiting for the terminal to unlock before each action', 'Recognizing the last page without an explicit indicator', 'Recovering the session without losing what was already collected'],
  ),
  outcomes: ls(
    ['Consultas repetitivas deixam de ser manuais', 'Resultados padronizados em formato tabular', 'Execução com relatório e tratamento de falhas'],
    ['Repetitive queries are no longer manual', 'Results standardized in tabular format', 'Runs with a report and failure handling'],
  ),
  snippet: {
    language: 'python',
    title: l('Leitura paginada em terminal 3270 (py3270)', 'Paginated reading in a 3270 terminal (py3270)'),
    code: `from py3270 import Emulator

ROWS = range(6, 20)


def read_results(em: Emulator, max_pages: int = 50) -> list[str]:
    results: list[str] = []
    for _ in range(max_pages):
        page = [em.string_get(row, 3, 60).strip() for row in ROWS]
        new_items = [line for line in page if line and line not in results]
        if not new_items:          # repeated screen => last page
            break
        results.extend(new_items)
        em.send_pf(8)              # next page
    return results
`,
  },
}
