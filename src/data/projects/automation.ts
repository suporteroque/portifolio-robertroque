import { Bot } from 'lucide-react'
import type { Project } from '@/types/project'
import { asset } from '@/utils/assets'

export const automationProject: Project = {
  slug: 'automacao-de-processos',
  category: 'automation',
  icon: Bot,
  title: { pt: 'Automação Inteligente de Processos', en: 'Intelligent Process Automation' },
  categoryLabel: { pt: 'Automação', en: 'Automation' },
  summary: {
    pt: 'Conceito de automação de rotinas em navegador, com execução em etapas, registro de logs e controle de status.',
    en: 'Concept of browser routine automation, with step-based execution, log recording and status control.',
  },
  technologies: ['Python', 'Selenium', 'Playwright'],
  problem: {
    pt: 'Rotinas repetitivas executadas manualmente em navegador consomem tempo e estão sujeitas a erros de execução.',
    en: 'Repetitive routines performed manually in a browser consume time and are prone to execution errors.',
  },
  solution: {
    pt: 'Uma automação em Python executa a rotina em etapas bem definidas, registra o log de cada passo, trata falhas com novas tentativas e informa o status final.',
    en: 'A Python automation runs the routine in well-defined steps, logs each step, handles failures with retries and reports the final status.',
  },
  architecture: [
    {
      title: { pt: 'Orquestrador', en: 'Orchestrator' },
      description: { pt: 'Python: define as etapas, a ordem e a política de novas tentativas.', en: 'Python: defines steps, order and retry policy.' },
    },
    {
      title: { pt: 'Driver de navegador', en: 'Browser driver' },
      description: { pt: 'Selenium e Playwright: executam as interações.', en: 'Selenium and Playwright: perform the interactions.' },
    },
    {
      title: { pt: 'Registro de logs', en: 'Logging' },
      description: { pt: 'Grava cada etapa com horário e status.', en: 'Records each step with timestamp and status.' },
    },
    {
      title: { pt: 'Relatório de execução', en: 'Execution report' },
      description: { pt: 'Resume o resultado e as falhas da execução.', en: 'Summarizes the result and failures of the run.' },
    },
  ],
  features: {
    pt: [
      'Execução em etapas com barra de progresso',
      'Logs detalhados por etapa',
      'Novas tentativas e tratamento de exceções',
      'Status e resumo de resultado',
      'Reinício da execução',
    ],
    en: [
      'Step-based execution with progress bar',
      'Detailed logs per step',
      'Retries and exception handling',
      'Status and result summary',
      'Run restart',
    ],
  },
  gallery: [
    {
      src: asset('images/projects/automacao-de-processos-1.svg'),
      alt: { pt: 'Ilustração de uma execução com barra de progresso, lista de etapas e painel de logs', en: 'Illustration of a run with a progress bar, a step list and a log panel' },
      caption: { pt: 'Execução em andamento', en: 'Run in progress' },
    },
    {
      src: asset('images/projects/automacao-de-processos-2.svg'),
      alt: { pt: 'Ilustração de uma linha do tempo de etapas concluídas e pendentes', en: 'Illustration of a timeline of completed and pending steps' },
      caption: { pt: 'Linha do tempo das etapas', en: 'Step timeline' },
    },
    {
      src: asset('images/projects/automacao-de-processos-3.svg'),
      alt: { pt: 'Ilustração de um resumo de resultado com gráfico circular e logs', en: 'Illustration of a result summary with a donut chart and logs' },
      caption: { pt: 'Resumo do resultado', en: 'Result summary' },
    },
  ],
  challenges: {
    pt: [
      'Lidar com elementos dinâmicos e tempos de carregamento',
      'Tornar as execuções repetíveis e retomáveis',
      'Registrar falhas de forma útil para diagnóstico',
    ],
    en: [
      'Dealing with dynamic elements and loading times',
      'Making runs repeatable and resumable',
      'Logging failures in a way that helps diagnosis',
    ],
  },
  outcomes: {
    pt: [
      'Rotinas padronizadas e repetíveis',
      'Rastreabilidade do que foi executado',
      'Menos intervenção manual na operação',
    ],
    en: [
      'Standardized, repeatable routines',
      'Traceability of what was executed',
      'Less manual intervention in operation',
    ],
  },
  snippet: {
    language: 'python',
    title: { pt: 'Execução em etapas com novas tentativas (Playwright)', en: 'Step execution with retries (Playwright)' },
    code: `import logging
from playwright.sync_api import sync_playwright

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")


def run(steps, retries=2):
    """steps: list of (name, callable(page)) pairs."""
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        for name, action in steps:
            for attempt in range(1, retries + 2):
                try:
                    action(page)
                    logging.info("step=%s status=ok", name)
                    break
                except Exception as exc:
                    logging.warning("step=%s attempt=%d error=%s", name, attempt, exc)
            else:
                logging.error("step=%s status=failed", name)
                break
        browser.close()
`,
  },
}
