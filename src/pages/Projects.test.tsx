import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import App from '@/App'
import { I18nProvider } from '@/i18n/I18nProvider'

function renderAt(path: string) {
  return render(
    <I18nProvider>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </I18nProvider>,
  )
}

describe('Catálogo de projetos', () => {
  beforeEach(() => localStorage.clear())

  it('lista os 4 projetos com imagem, detalhes e demonstração', () => {
    renderAt('/projetos')
    expect(screen.getByRole('status')).toHaveTextContent('4 projetos encontrados')
    expect(screen.getAllByRole('link', { name: /Explorar demonstração:/ })).toHaveLength(4)
    expect(screen.getAllByRole('img').length).toBeGreaterThanOrEqual(4)
  })

  it('filtra por categoria e tecnologia, e limpa os filtros', async () => {
    renderAt('/projetos')
    const filters = within(screen.getByRole('group', { name: 'Filtros de projetos' }))
    await userEvent.click(filters.getByRole('button', { name: 'Dashboards' }))
    expect(screen.getByRole('status')).toHaveTextContent('1 projeto encontrado')

    await userEvent.click(filters.getByRole('button', { name: 'DuckDB' }))
    expect(screen.getByRole('heading', { name: 'Nenhum projeto corresponde aos filtros' })).toBeInTheDocument()

    await userEvent.click(screen.getAllByRole('button', { name: 'Limpar filtros' })[0])
    expect(screen.getByRole('status')).toHaveTextContent('4 projetos encontrados')
  })

  it('aplica filtros vindos da URL e ignora valores inválidos', () => {
    const { unmount } = renderAt('/projetos?tecnologia=Playwright')
    expect(screen.getByRole('status')).toHaveTextContent('1 projeto encontrado')
    unmount()
    renderAt('/projetos?categoria=inexistente')
    expect(screen.getByRole('status')).toHaveTextContent('4 projetos encontrados')
  })
})

describe('Detalhes do projeto', () => {
  beforeEach(() => localStorage.clear())

  it('exibe todas as seções exigidas', () => {
    renderAt('/projetos/automacao-de-processos')
    expect(screen.getByRole('heading', { level: 1, name: 'Automação Inteligente de Processos' })).toBeInTheDocument()
    for (const name of [
      'Contexto e solução',
      'Tecnologias utilizadas',
      'Arquitetura simplificada',
      'Funcionalidades',
      'Galeria de imagens',
      'Desafios técnicos',
      'Resultados qualitativos',
      'Trecho de código genérico',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
    expect(screen.getAllByRole('link', { name: /Explorar demonstração/ })[0]).toHaveAttribute(
      'href',
      '/demo/automacao-de-processos',
    )
  })

  it('troca a imagem da galeria pelas miniaturas', async () => {
    renderAt('/projetos/dashboard-executivo')
    expect(screen.getByText('Visão geral com KPIs')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: /Selecionar imagem: Tabela de detalhamento/ }))
    expect(screen.getByText('Tabela de detalhamento', { selector: 'figcaption' })).toBeInTheDocument()
  })

  it('copia o código e informa o sucesso', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    renderAt('/projetos/sistema-de-gestao')
    await userEvent.click(screen.getByRole('button', { name: 'Copiar código' }))
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining('FastAPI'))
    expect(await screen.findByText('Copiado!')).toBeInTheDocument()
  })

  it('mostra mensagem para projeto inexistente', () => {
    renderAt('/projetos/nao-existe')
    expect(screen.getByRole('heading', { name: 'Projeto não encontrado' })).toBeInTheDocument()
  })
})

describe('Rota de demonstração', () => {
  it('exibe o aviso de ambiente demonstrativo, o retorno ao portfólio e sem botão do WhatsApp', () => {
    renderAt('/demo/dashboard-executivo')
    expect(screen.getByRole('note')).toHaveTextContent(/Ambiente demonstrativo/)
    expect(screen.getByRole('link', { name: 'Voltar ao portfólio' })).toHaveAttribute('href', '/projetos/dashboard-executivo')
    expect(screen.queryByRole('link', { name: /Conversar pelo WhatsApp/ })).not.toBeInTheDocument()
  })
})
