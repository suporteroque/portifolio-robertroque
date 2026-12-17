import { Bot } from 'lucide-react'
import { l, ls } from '@/data/projects/helpers'
import type { Project } from '@/types/project'

export const adminAutomation: Project = {
  slug: 'automacao-processamento-administrativo',
  category: 'automation',
  icon: Bot,
  title: l('Automação de Processamento Administrativo', 'Administrative Processing Automation'),
  categoryLabel: l('Automação', 'Automation'),
  summary: l(
    'Suíte de automações que extrai dados de documentos PDF, cria demandas em um portal web e acompanha o processamento em sistemas legados, com interface própria para executar e monitorar.',
    'Suite of automations that extracts data from PDF documents, creates requests in a web portal and follows processing in legacy systems, with its own interface to run and monitor.',
  ),
  technologies: ['Python', 'Playwright', 'Selenium', 'PyMuPDF', 'NiceGUI', 'openpyxl', 'Pandas'],
  problem: l(
    'Rotinas administrativas exigiam extrair informações de documentos, conferi-las e tramitá-las manualmente entre um portal web e sistemas legados, com risco de erro e retrabalho.',
    'Administrative routines required extracting information from documents, checking it and moving it manually between a web portal and legacy systems, with risk of errors and rework.',
  ),
  solution: l(
    'Um conjunto de módulos Python automatiza o fluxo de ponta a ponta: lê PDFs, organiza os registros para conferência, abre as demandas no portal via navegador automatizado e exporta dados para a etapa seguinte. Uma interface web local permite simular, executar, parar e acompanhar cada automação.',
    'A set of Python modules automates the flow end to end: it reads PDFs, organizes records for review, opens requests in the portal through an automated browser and exports data for the next stage. A local web interface lets users simulate, run, stop and follow each automation.',
  ),
  architecture: [
    { title: l('Extração', 'Extraction'), description: l('PyMuPDF lê os PDFs e gera registros estruturados (JSON/CSV).', 'PyMuPDF reads PDFs and produces structured records (JSON/CSV).') },
    { title: l('Classificação', 'Classification'), description: l('Pandas e openpyxl organizam e classificam os casos; ambíguos vão para revisão manual.', 'Pandas and openpyxl organize and classify cases; ambiguous ones go to manual review.') },
    { title: l('Automação web', 'Web automation'), description: l('Playwright e Selenium preenchem formulários, tratam modais e validam antes de salvar.', 'Playwright and Selenium fill forms, handle modals and validate before saving.') },
    { title: l('Interface de controle', 'Control interface'), description: l('NiceGUI: execução, simulação, parada, logs e relatórios; sessão exclusiva por automação.', 'NiceGUI: run, simulate, stop, logs and reports; exclusive session per automation.') },
  ],
  features: ls(
    [
      'Extração de dados de documentos PDF',
      'Modo de simulação antes da execução real',
      'Validações antes de salvar ou assinar',
      'Tratamento de modais e bloqueios do portal',
      'Controle persistente de progresso e relatórios CSV',
      'Casos ambíguos interrompidos para revisão manual',
    ],
    [
      'Data extraction from PDF documents',
      'Simulation mode before the real run',
      'Validations before saving or signing',
      'Handling of portal modals and blocks',
      'Persistent progress tracking and CSV reports',
      'Ambiguous cases stopped for manual review',
    ],
  ),
  screens: [
    {
      id: 'menu',
      kind: 'flow',
      windowTitle: l('Painel de automações', 'Automation panel'),
      caption: l('Fluxo de uma execução', 'Run flow'),
      alt: l('Lista de etapas: extração concluída, classificação concluída, criação de demandas em andamento e relatório pendente', 'Step list: extraction done, classification done, request creation in progress and report pending'),
      steps: [
        { label: l('Extrair dados dos PDFs', 'Extract data from PDFs'), state: 'done' },
        { label: l('Classificar e validar registros', 'Classify and validate records'), state: 'done' },
        { label: l('Criar demandas no portal', 'Create requests in the portal'), state: 'active' },
        { label: l('Acompanhar processamento', 'Follow processing'), state: 'pending' },
        { label: l('Gerar relatório', 'Generate report'), state: 'pending' },
      ],
    },
    {
      id: 'registros',
      kind: 'table',
      windowTitle: l('Registros para execução', 'Records to run'),
      caption: l('Seleção e status dos registros (dados fictícios)', 'Record selection and status (fictitious data)'),
      alt: l('Tabela com identificador, categoria e status de cada registro fictício', 'Table with identifier, category and status of each fictitious record'),
      columns: ls(['Registro', 'Categoria', 'Status'], ['Record', 'Category', 'Status']),
      rows: [
        ['REG-001', 'Tipo A', 'OK'],
        ['REG-002', 'Tipo B', 'OK'],
        ['REG-003', 'Tipo A', 'REVISAR'],
        ['REG-004', 'Tipo C', 'OK'],
        ['REG-005', 'Tipo B', 'ERRO'],
      ],
      statusColumn: { index: 2, tones: { OK: 'ok', REVISAR: 'warn', ERRO: 'err' } },
    },
    {
      id: 'logs',
      kind: 'terminal',
      style: 'console',
      windowTitle: l('Execução · logs', 'Run · logs'),
      caption: l('Painel de logs com simulação e execução', 'Log panel with simulation and execution'),
      alt: l('Linhas de log informando etapas concluídas, uma nova tentativa e a conclusão', 'Log lines reporting completed steps, a retry and completion'),
      lines: [
        { text: '[INFO] modo=simulacao registros=5', tone: 'info' },
        { text: '[ OK ] REG-001 extraido', tone: 'ok' },
        { text: '[ OK ] REG-002 extraido', tone: 'ok' },
        { text: '[WARN] REG-003 ambiguo -> revisao manual', tone: 'warn' },
        { text: '[ERR ] REG-005 modal inesperado (tentativa 1/2)', tone: 'err' },
        { text: '[ OK ] REG-005 concluido na tentativa 2', tone: 'ok' },
        { text: '[INFO] relatorio.csv gerado', tone: 'info' },
      ],
    },
  ],
  challenges: ls(
    [
      'Lidar com modais, bloqueios e tempos de carregamento do portal',
      'Evitar execuções concorrentes na mesma sessão',
      'Decidir quando parar e pedir revisão humana em vez de arriscar um erro',
    ],
    [
      'Dealing with modals, blocks and loading times in the portal',
      'Preventing concurrent runs in the same session',
      'Deciding when to stop and ask for human review instead of risking an error',
    ],
  ),
  outcomes: ls(
    [
      'Menos digitação e conferência manual repetitiva',
      'Execuções rastreáveis, com logs e relatórios',
      'Segurança operacional: simulação e validações antes de gravar',
    ],
    [
      'Less repetitive manual typing and checking',
      'Traceable runs, with logs and reports',
      'Operational safety: simulation and validations before saving',
    ],
  ),
  snippet: {
    language: 'python',
    title: l('Extração de texto de PDF (PyMuPDF)', 'PDF text extraction (PyMuPDF)'),
    code: `import re
import fitz  # PyMuPDF

PATTERN = re.compile(r"REF-(\\d{4})")


def extract_references(pdf_path: str) -> list[str]:
    """Return every reference code found in the document."""
    found: list[str] = []
    with fitz.open(pdf_path) as doc:
        for page in doc:
            found.extend(PATTERN.findall(page.get_text()))
    return sorted(set(found))
`,
  },
  demos: ['automacao-de-processos'],
}
