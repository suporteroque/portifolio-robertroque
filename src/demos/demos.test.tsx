import { act, render, screen, within } from '@testing-library/react'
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

beforeEach(() => localStorage.clear())

describe('Demo: Sistema de Gestão', () => {
  it('busca, pagina, cria, edita e exclui registros', async () => {
    renderAt('/demo/sistema-de-gestao')
    expect(await screen.findByRole('table', { name: 'Registros fictícios' })).toBeInTheDocument()
    expect(screen.getByText('48 registro(s)')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Próxima' }))
    expect(screen.getByText('Página 2 de 6', { selector: 'span' })).toBeInTheDocument()

    await userEvent.type(screen.getByLabelText('Buscar por nome ou responsável'), 'Registro 012')
    expect(screen.getByText('1 registro(s)')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Detalhes: Registro 012' }))
    expect(within(screen.getByRole('region', { name: 'Detalhes do registro' })).getByText('Registro 012')).toBeInTheDocument()

    await userEvent.clear(screen.getByLabelText('Buscar por nome ou responsável'))
    await userEvent.click(screen.getByRole('button', { name: 'Novo registro' }))
    const dialog = screen.getByRole('dialog', { name: 'Novo registro' })
    await userEvent.click(within(dialog).getByRole('button', { name: 'Salvar' }))
    expect(within(dialog).getAllByRole('alert').length).toBeGreaterThanOrEqual(3)

    await userEvent.type(within(dialog).getByLabelText('Nome'), 'Registro de teste')
    await userEvent.type(within(dialog).getByLabelText('Responsável'), 'Responsável 9')
    await userEvent.type(within(dialog).getByLabelText('Valor (unidades)'), '250')
    await userEvent.type(within(dialog).getByLabelText('Data'), '2025-05-20')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Salvar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByText('Registro criado.')).toBeInTheDocument()
    expect(screen.getByText('49 registro(s)')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Excluir: Registro de teste' }))
    await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Excluir' }))
    expect(screen.getByText('Registro excluído.')).toBeInTheDocument()
    expect(screen.getByText('48 registro(s)')).toBeInTheDocument()
  })

  it('fecha o diálogo com Escape', async () => {
    renderAt('/demo/sistema-de-gestao')
    await userEvent.click(await screen.findByRole('button', { name: 'Novo registro' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})

describe('Demo: Automação', () => {
  afterEach(() => vi.useRealTimers())

  it('executa a simulação até o fim, com nova tentativa, e permite reiniciar', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    renderAt('/demo/automacao-de-processos')
    const start = await screen.findByRole('button', { name: 'Iniciar execução' })
    await act(async () => start.click())
    expect(screen.getByText('Executando')).toBeInTheDocument()

    await act(async () => {
      await vi.advanceTimersByTimeAsync(12000)
    })
    expect(screen.getByText(/^Status:/)).toHaveTextContent('Status: Concluída')
    expect(screen.getByRole('log')).toHaveTextContent('Nova tentativa 1/2')
    expect(screen.getByRole('progressbar', { name: 'Progresso geral' })).toHaveAttribute('aria-valuenow', '100')
    expect(screen.getByRole('heading', { name: 'Resultado da execução' })).toBeInTheDocument()

    await act(async () => screen.getByRole('button', { name: 'Reiniciar simulação' }).click())
    expect(screen.getByRole('progressbar', { name: 'Progresso geral' })).toHaveAttribute('aria-valuenow', '0')
    expect(screen.queryByRole('heading', { name: 'Resultado da execução' })).not.toBeInTheDocument()
  })
})

describe('Demo: Dashboard', () => {
  it('atualiza os indicadores ao filtrar período e linha', async () => {
    renderAt('/demo/dashboard-executivo')
    const count = async () =>
      (await screen.findByText('Registros', { selector: 'p' }, { timeout: 8000 })).nextElementSibling?.textContent
    expect(await count()).toBe('240')
    await userEvent.click(screen.getByRole('button', { name: 'Últimos 3 meses' }))
    expect(await count()).toBe('60')
    await userEvent.selectOptions(screen.getByLabelText('Linha'), 'b')
    expect(Number(await count())).toBeLessThan(60)
    await userEvent.click(screen.getByRole('button', { name: 'Limpar filtros' }))
    expect(await count()).toBe('240')
  })
})

describe('Demo: Integração de dados', () => {
  afterEach(() => vi.useRealTimers())

  it('executa o pipeline e exibe antes/depois e o relatório', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    renderAt('/demo/integracao-de-dados')
    const start = await screen.findByRole('button', { name: 'Iniciar pipeline' })
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
    await act(async () => start.click())
    await act(async () => {
      await vi.advanceTimersByTimeAsync(8000)
    })
    expect(screen.getByRole('table', { name: 'Antes (dados brutos)' })).toBeInTheDocument()
    expect(screen.getByRole('table', { name: 'Depois (dados tratados)' })).toBeInTheDocument()
    const report = within(screen.getByRole('region', { name: 'Relatório demonstrativo' }))
    expect(report.getByText('Linhas lidas').nextElementSibling).toHaveTextContent('26')
    expect(report.getByText('Rejeitadas').nextElementSibling).toHaveTextContent('7')
    expect(screen.getByRole('button', { name: 'Iniciar pipeline' })).toBeDisabled()
  })
})
