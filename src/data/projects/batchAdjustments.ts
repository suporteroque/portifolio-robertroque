import { Workflow } from 'lucide-react'
import { l, ls } from '@/data/projects/helpers'
import type { Project } from '@/types/project'

export const batchAdjustments: Project = {
  slug: 'processamento-em-lote-com-checkpoint',
  category: 'automation',
  icon: Workflow,
  title: l('Processamento em Lote com Checkpoint', 'Batch Processing with Checkpoints'),
  categoryLabel: l('Automação', 'Automation'),
  summary: l(
    'Automação de processamento em lote a partir de planilhas, com lançador guiado, verificações prévias, checkpoint de progresso, logs de execução e de erros e modo de simulação.',
    'Spreadsheet-driven batch processing automation, with a guided launcher, pre-checks, progress checkpoints, execution and error logs and a simulation mode.',
  ),
  technologies: ['Python'],
  problem: l(
    'Ajustes repetitivos aplicados a muitos registros precisavam ser executados com segurança, podendo ser interrompidos e retomados sem repetir o que já foi feito.',
    'Repetitive adjustments applied to many records had to run safely, with the ability to be interrupted and resumed without repeating what was already done.',
  ),
  solution: l(
    'Um lançador para Windows verifica o ambiente (interpretador, script, regras e planilha), permite escolher o arquivo de entrada e definir parâmetros de lote, checkpoint e logs, executa o processamento e mostra o resultado final e o código de saída.',
    'A Windows launcher checks the environment (interpreter, script, rules and spreadsheet), lets the user choose the input file and set batch, checkpoint and log parameters, runs the processing and shows the final result and exit code.',
  ),
  architecture: [
    { title: l('Lançador', 'Launcher'), description: l('Script .bat: verificações prévias e escolha de entrada.', '.bat script: pre-checks and input selection.') },
    { title: l('Parâmetros', 'Parameters'), description: l('Tamanho do lote, checkpoint, modo visível e simulação.', 'Batch size, checkpoint, visible mode and simulation.') },
    { title: l('Processamento', 'Processing'), description: l('Script Python executado em lote, com log geral e de erros.', 'Python script run in batches, with general and error logs.') },
    { title: l('Resultado', 'Result'), description: l('Mensagem de sucesso/falha e código de saída.', 'Success/failure message and exit code.') },
  ],
  features: ls(
    ['Verificações prévias do ambiente e dos arquivos', 'Checkpoint para retomar o processamento', 'Log geral e log de erros', 'Modo de simulação e modo visível configuráveis'],
    ['Pre-checks of environment and files', 'Checkpoint to resume processing', 'General and error logs', 'Configurable simulation and visible modes'],
  ),
  screens: [
    {
      id: 'lancador',
      kind: 'terminal',
      style: 'console',
      windowTitle: l('Lançador', 'Launcher'),
      caption: l('Verificações e parâmetros (dados fictícios)', 'Checks and parameters (fictitious data)'),
      alt: l('Console com verificações do ambiente concluídas e parâmetros do lote', 'Console with completed environment checks and batch parameters'),
      lines: [
        { text: '[OK] interpretador Python encontrado', tone: 'ok' },
        { text: '[OK] script de processamento encontrado', tone: 'ok' },
        { text: '[OK] arquivo de regras encontrado', tone: 'ok' },
        { text: 'entrada: entrada_exemplo.xlsx', tone: 'info' },
        { text: 'lote=50  checkpoint=ligado  simulacao=desligada', tone: 'info' },
        { text: 'iniciando...', tone: 'muted' },
      ],
    },
    {
      id: 'progresso',
      kind: 'flow',
      windowTitle: l('Processamento', 'Processing'),
      caption: l('Lotes concluídos e checkpoint', 'Completed batches and checkpoint'),
      alt: l('Lista de lotes concluídos, um lote em andamento e lotes pendentes', 'List of completed batches, one batch in progress and pending batches'),
      steps: [
        { label: l('Lote 1 · 50 registros', 'Batch 1 · 50 records'), state: 'done' },
        { label: l('Lote 2 · 50 registros', 'Batch 2 · 50 records'), state: 'done' },
        { label: l('Lote 3 · 50 registros', 'Batch 3 · 50 records'), state: 'active' },
        { label: l('Lote 4', 'Batch 4'), state: 'pending' },
      ],
    },
  ],
  challenges: ls(
    ['Garantir que o checkpoint permita retomar sem duplicar ajustes', 'Dar clareza a quem executa (verificações e mensagens)', 'Separar registro de erros do log geral'],
    ['Ensuring the checkpoint allows resuming without duplicating adjustments', 'Giving clarity to the person running it (checks and messages)', 'Separating error records from the general log'],
  ),
  outcomes: ls(
    ['Processamento repetível e retomável', 'Menos falhas por ambiente incompleto', 'Rastreabilidade por logs'],
    ['Repeatable, resumable processing', 'Fewer failures from an incomplete environment', 'Traceability through logs'],
  ),
  snippet: {
    language: 'python',
    title: l('Checkpoint simples em JSON', 'Simple JSON checkpoint'),
    code: `import json
from pathlib import Path

CHECKPOINT = Path("checkpoint.json")


def load_done() -> set[str]:
    if CHECKPOINT.exists():
        return set(json.loads(CHECKPOINT.read_text(encoding="utf-8")))
    return set()


def mark_done(done: set[str], key: str) -> None:
    done.add(key)
    CHECKPOINT.write_text(json.dumps(sorted(done)), encoding="utf-8")
`,
  },
}
