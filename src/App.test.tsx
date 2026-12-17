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

describe('App', () => {
  beforeEach(() => localStorage.clear())

  it('renderiza a Home com o nome e navegação principal', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 1, name: /Robert Martins Roque/ })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Navegação principal' })).toBeInTheDocument()
  })

  it('exibe a página 404 para rotas inexistentes', () => {
    renderAt('/nao-existe')
    expect(screen.getByRole('heading', { name: 'Página não encontrada' })).toBeInTheDocument()
  })

  it('lista os 4 cases em destaque na Home, com link para os detalhes', () => {
    renderAt('/')
    expect(screen.getByRole('heading', { level: 2, name: 'Projetos em destaque' })).toBeInTheDocument()
    const detail = screen.getByRole('link', { name: /Ver detalhes: Automação de Processamento Administrativo/ })
    expect(detail).toHaveAttribute('href', '/projetos/automacao-processamento-administrativo')
    expect(screen.getAllByRole('link', { name: /Ver detalhes:/ })).toHaveLength(4)
  })

  it('exibe Sobre com perfis profissionais e Tecnologias agrupadas', () => {
    const { unmount } = renderAt('/sobre')
    expect(screen.getByRole('heading', { level: 1, name: 'Sobre mim' })).toBeInTheDocument()
    const profiles = within(screen.getByRole('list', { name: 'Perfis profissionais' }))
    expect(profiles.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute(
      'href',
      expect.stringContaining('linkedin.com/in/'),
    )
    expect(profiles.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', 'https://github.com/suporteroque')
    unmount()
    renderAt('/tecnologias')
    expect(screen.getByRole('heading', { level: 3, name: 'DuckDB' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Playwright' })).toBeInTheDocument()
  })

  it('alterna o idioma entre PT e EN', async () => {
    renderAt('/')
    await userEvent.click(screen.getByRole('button', { name: /English/ }))
    expect(screen.getAllByRole('link', { name: 'Get in touch' }).length).toBeGreaterThan(0)
    expect(document.documentElement.lang).toBe('en')
  })

  it('alterna o tema claro/escuro', async () => {
    renderAt('/')
    await userEvent.click(screen.getByRole('button', { name: /tema/i }))
    expect(localStorage.getItem('theme')).toMatch(/light|dark/)
  })

  it('exibe o botão flutuante do WhatsApp com URL codificada e fora das demos', () => {
    renderAt('/')
    const link = screen.getByRole('link', { name: /Conversar pelo WhatsApp/ })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link.getAttribute('href')).toMatch(/^https:\/\/wa\.me\/\d{12,13}\?text=Ol%C3%A1%2C%20Robert/)
  })

  it('oculta o botão flutuante nas rotas de demonstração', () => {
    renderAt('/demo/qualquer')
    expect(screen.queryByRole('link', { name: /Conversar pelo WhatsApp/ })).not.toBeInTheDocument()
  })
})
