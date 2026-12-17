import { AppWindow } from 'lucide-react'
import { l, ls } from '@/data/projects/helpers'
import type { Project } from '@/types/project'

export const documentAutomation: Project = {
  slug: 'automacao-de-documentos-e-simulador',
  category: 'systems',
  icon: AppWindow,
  title: l('Automação de Documentos e Simulador Desktop', 'Document Automation and Desktop Simulator'),
  categoryLabel: l('Sistemas', 'Systems'),
  summary: l(
    'Aplicativos desktop em Python que extraem conteúdo de documentos Word para planilhas e automatizam a atualização de uma planilha de simulação, com processamento em segundo plano e painel de progresso.',
    'Python desktop applications that extract content from Word documents into spreadsheets and automate the update of a simulation workbook, with background processing and a progress panel.',
  ),
  technologies: ['Python', 'Tkinter', 'openpyxl', 'Windows COM'],
  problem: l(
    'A leitura manual de muitos documentos e a atualização de planilhas de simulação eram lentas e propensas a erros.',
    'Reading many documents manually and updating simulation workbooks was slow and error-prone.',
  ),
  solution: l(
    'Interfaces desktop iniciam o processamento em threads para não travar a tela, mostram barra de progresso e mensagens, permitem reprocessar tudo ou apenas documentos novos e sinalizam os itens que exigem revisão manual. A automação do Office é feita por COM do Windows.',
    'Desktop interfaces start processing in threads so the UI does not freeze, show a progress bar and messages, allow reprocessing everything or only new documents and flag items needing manual review. Office automation is done through Windows COM.',
  ),
  architecture: [
    { title: l('Interface desktop', 'Desktop interface'), description: l('Tkinter/CustomTkinter: seleção de pasta ou arquivos, progresso e mensagens.', 'Tkinter/CustomTkinter: folder or file selection, progress and messages.') },
    { title: l('Execução em segundo plano', 'Background execution'), description: l('Threads e filas com callbacks de progresso.', 'Threads and queues with progress callbacks.') },
    { title: l('Extração de documentos', 'Document extraction'), description: l('Leitura de conteúdo Word e geração/atualização de planilhas (openpyxl).', 'Reading Word content and generating/updating workbooks (openpyxl).') },
    { title: l('Automação do Office', 'Office automation'), description: l('COM do Windows para operar a planilha de simulação.', 'Windows COM to drive the simulation workbook.') },
  ],
  features: ls(
    ['Processar tudo ou apenas documentos novos', 'Barra de progresso e painel de atividade', 'Itens sinalizados para revisão manual', 'Validação de dependências antes de iniciar'],
    ['Process everything or only new documents', 'Progress bar and activity panel', 'Items flagged for manual review', 'Dependency validation before starting'],
  ),
  screens: [
    {
      id: 'app',
      kind: 'flow',
      windowTitle: l('Processador de documentos', 'Document processor'),
      caption: l('Etapas e progresso (dados fictícios)', 'Steps and progress (fictitious data)'),
      alt: l('Lista de etapas do processamento: seleção concluída, leitura em andamento e geração pendente', 'Processing step list: selection done, reading in progress and generation pending'),
      steps: [
        { label: l('Selecionar pasta de documentos', 'Select documents folder'), state: 'done' },
        { label: l('Ler e extrair conteúdo', 'Read and extract content'), state: 'active' },
        { label: l('Atualizar planilha', 'Update workbook'), state: 'pending' },
        { label: l('Listar itens para revisão', 'List items for review'), state: 'pending' },
      ],
    },
    {
      id: 'atividade',
      kind: 'terminal',
      style: 'console',
      windowTitle: l('Painel de atividade', 'Activity panel'),
      caption: l('Mensagens em tempo real', 'Real-time messages'),
      alt: l('Mensagens de processamento por documento, incluindo um item para revisão manual', 'Processing messages per document, including an item for manual review'),
      lines: [
        { text: 'modo: apenas novos (3 de 8)', tone: 'info' },
        { text: 'DOC-006 ... extraido', tone: 'ok' },
        { text: 'DOC-007 ... extraido', tone: 'ok' },
        { text: 'DOC-008 ... revisao manual (campo ausente)', tone: 'warn' },
        { text: 'planilha atualizada', tone: 'info' },
      ],
    },
  ],
  challenges: ls(
    ['Manter a interface responsiva durante processamentos longos', 'Operar o Office por COM com segurança', 'Identificar itens ambíguos em vez de assumir valores'],
    ['Keeping the interface responsive during long processing', 'Driving Office through COM safely', 'Identifying ambiguous items instead of assuming values'],
  ),
  outcomes: ls(
    ['Menos leitura e digitação manual', 'Processamento incremental (apenas novos)', 'Itens duvidosos separados para revisão'],
    ['Less manual reading and typing', 'Incremental processing (only new items)', 'Doubtful items set aside for review'],
  ),
  snippet: {
    language: 'python',
    title: l('Processamento em thread com callback de progresso', 'Threaded processing with progress callback'),
    code: `import threading
from collections.abc import Callable


def run_in_background(items: list[str], work: Callable[[str], None],
                      on_progress: Callable[[int, int], None]) -> threading.Thread:
    def worker() -> None:
        for index, item in enumerate(items, start=1):
            work(item)
            on_progress(index, len(items))

    thread = threading.Thread(target=worker, daemon=True)
    thread.start()
    return thread
`,
  },
}
