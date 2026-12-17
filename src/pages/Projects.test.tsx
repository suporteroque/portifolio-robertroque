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
    expect(screen.getAllByText('Case anonimizado')).toHaveLength(7)
    expect(screen.getAllByText('Capturas reais')).toHaveLength(2)
    expect(screen.getByRole('link', { name: /Telas do projeto: Jeton/ })).toHaveAttribute('href', '/projetos/automacao-processamento-administrativo')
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

  it('exibe todas as seções, o aviso de edição das capturas e as demonstrações relacionadas', () => {
    renderAt('/projetos/plataforma-de-gestao-e-analise')
    expect(screen.getByRole('heading', { level: 1, name: /SISDAPE/ })).toBeInTheDocument()
    expect(screen.getByText(/Capturas da interface original/)).toBeInTheDocument()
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
    expect(screen.queryByRole('button', { name: 'Capturas reais' })).not.toBeInTheDocument()
    expect(screen.getByText(/Telas recriadas com dados sintéticos/)).toBeInTheDocument()
  })

  it.each([
    ['plataforma-de-gestao-e-analise', 4, 'Dashboard de vínculos'],
    ['automacao-processamento-administrativo', 3, 'Casos especiais'],
  ])('abre as capturas de %s antes das ilustrações e amplia a imagem selecionada', async (slug, count, last) => {
    renderAt(`/projetos/${slug}`)
    const gallery = within(screen.getByRole('region', { name: 'Telas do projeto' }))
    const thumbnails = gallery.getByRole('list', { name: 'Selecionar tela' })
    expect(within(thumbnails).getAllByRole('button')).toHaveLength(count)
    const first = gallery.getByRole('img').getAttribute('src')
    await userEvent.click(gallery.getByRole('button', { name: last }))
    const selected = gallery.getByRole('img').getAttribute('src')
    expect(selected).not.toBe(first)
    const zoom = gallery.getByRole('link', { name: /Ampliar em nova aba/ })
    expect(zoom).toHaveAttribute('href', selected)
    expect(zoom).toHaveAttribute('target', '_blank')
    await userEvent.click(gallery.getByRole('button', { name: 'Ilustrações' }))
    expect(gallery.queryByRole('link')).not.toBeInTheDocument()
    await userEvent.click(gallery.getByRole('button', { name: 'Capturas reais' }))
    expect(gallery.getByRole('img')).toHaveAttribute('src', first)
  })

  it('troca a ilustração da galeria pelos botões de legenda', async () => {
    renderAt('/projetos/plataforma-de-gestao-e-analise')
    await userEvent.click(screen.getByRole('button', { name: 'Ilustrações' }))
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
