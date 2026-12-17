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

  it('lista os 9 cases com prévia da tela e links de detalhes e de demonstração', () => {
    renderAt('/projetos')
    expect(screen.getByRole('status')).toHaveTextContent('9 projetos encontrados')
    expect(screen.getAllByRole('link', { name: /Ver detalhes:/ })).toHaveLength(9)
    expect(screen.getAllByRole('link', { name: /Explorar demonstração:/ })).toHaveLength(4)
    expect(screen.getAllByText('Case anonimizado')).toHaveLength(9)
  })

  it('filtra por categoria e tecnologia, e limpa os filtros', async () => {
    renderAt('/projetos')
    const filters = within(screen.getByRole('group', { name: 'Filtros de projetos' }))
    await userEvent.click(filters.getByRole('button', { name: 'Integração de dados' }))
    expect(screen.getByRole('status')).toHaveTextContent('2 projetos encontrados')

    await userEvent.click(filters.getByRole('button', { name: 'DuckDB' }))
    expect(screen.getByRole('heading', { name: 'Nenhum projeto corresponde aos filtros' })).toBeInTheDocument()

    await userEvent.click(screen.getAllByRole('button', { name: 'Limpar filtros' })[0])
    expect(screen.getByRole('status')).toHaveTextContent('9 projetos encontrados')
  })

  it('aplica filtros vindos da URL e ignora valores inválidos', () => {
    const { unmount } = renderAt('/projetos?tecnologia=Playwright')
    expect(screen.getByRole('status')).toHaveTextContent('1 projeto encontrado')
    unmount()
    renderAt('/projetos?categoria=inexistente')
    expect(screen.getByRole('status')).toHaveTextContent('9 projetos encontrados')
  })
})

describe('Detalhes do projeto', () => {
  beforeEach(() => localStorage.clear())

  it('exibe todas as seções, o aviso de anonimização e as demonstrações relacionadas', () => {
    renderAt('/projetos/plataforma-de-gestao-e-analise')
    expect(screen.getByRole('heading', { level: 1, name: 'Plataforma de Gestão e Análise de Pessoal' })).toBeInTheDocument()
    expect(screen.getByText(/descrito de forma anonimizada/)).toBeInTheDocument()
    for (const name of [
      'Contexto e solução',
      'Tecnologias utilizadas',
      'Arquitetura simplificada',
      'Funcionalidades',
      'Telas do projeto',
      'Desafios técnicos',
      'Resultados qualitativos',
      'Trecho de código genérico',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeInTheDocument()
    }
    const demoLinks = screen.getAllByRole('link', { name: /Explorar demonstração:/ })
    expect(demoLinks.map((a) => a.getAttribute('href')).sort()).toEqual(['/demo/dashboard-executivo', '/demo/sistema-de-gestao'])
  })

  it('não mostra botão de demonstração para cases sem demo', () => {
    renderAt('/projetos/extracao-em-terminal-legado')
    expect(screen.getByRole('heading', { level: 1, name: /Terminal Legado/ })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Explorar demonstração/ })).not.toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Experimente a demonstração' })).not.toBeInTheDocument()
  })

  it('troca a tela da galeria pelos botões de legenda', async () => {
    renderAt('/projetos/plataforma-de-gestao-e-analise')
    expect(screen.getByText('Indicadores e evolução mensal (dados fictícios)', { selector: 'figcaption' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Tabela interativa com filtros laterais' }))
    expect(screen.getByText('Tabela interativa com filtros laterais', { selector: 'figcaption' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Tabela com registro, categoria, período e situação/ })).toBeInTheDocument()
  })

  it('copia o código e informa o sucesso', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    renderAt('/projetos/plataforma-de-gestao-e-analise')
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
  it('exibe o aviso de ambiente demonstrativo, o retorno ao case relacionado e sem botão do WhatsApp', () => {
    renderAt('/demo/dashboard-executivo')
    expect(screen.getByRole('note')).toHaveTextContent(/Ambiente demonstrativo/)
    expect(screen.getByRole('link', { name: 'Voltar ao portfólio' })).toHaveAttribute('href', '/projetos/plataforma-de-gestao-e-analise')
    expect(screen.queryByRole('link', { name: /Conversar pelo WhatsApp/ })).not.toBeInTheDocument()
  })
})
