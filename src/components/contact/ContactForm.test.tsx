import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ReactElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { ContactChannels } from '@/components/contact/ContactChannels'
import { ContactForm } from '@/components/contact/ContactForm'
import { I18nProvider } from '@/i18n/I18nProvider'
import type { ContactChannels as Channels } from '@/utils/contact'
import type * as ContactFormModule from '@/utils/contactForm'
import { openMailClient } from '@/utils/contactForm'

vi.mock('@/utils/contactForm', async (importOriginal) => ({
  ...(await importOriginal<typeof ContactFormModule>()),
  openMailClient: vi.fn(),
}))

const none: Channels = { email: null, whatsapp: null, github: null, linkedin: null, formEndpoint: null }
const withEmail: Channels = { ...none, email: { address: 'contato@example.com', mailto: 'mailto:contato@example.com' } }

function wrap(ui: ReactElement) {
  return render(
    <I18nProvider>
      <MemoryRouter>{ui}</MemoryRouter>
    </I18nProvider>,
  )
}

async function fillForm() {
  await userEvent.type(screen.getByLabelText('Nome'), 'Maria Teste')
  await userEvent.type(screen.getByLabelText('Seu e-mail'), 'maria@example.com')
  await userEvent.type(screen.getByLabelText('Assunto'), 'Oportunidade')
  await userEvent.type(screen.getByLabelText('Mensagem'), 'Gostaria de conversar sobre uma vaga.')
}

beforeEach(() => {
  localStorage.clear()
  vi.mocked(openMailClient).mockClear()
})

describe('ContactForm', () => {
  it('valida os campos, foca o primeiro inválido e não envia nada', async () => {
    wrap(<ContactForm channels={withEmail} />)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir no meu e-mail' }))
    expect(screen.getByText('Informe seu nome (mínimo de 2 caracteres).')).toBeInTheDocument()
    expect(screen.getByText('Informe um e-mail válido.')).toBeInTheDocument()
    expect(screen.getByLabelText('Nome')).toHaveFocus()
    expect(openMailClient).not.toHaveBeenCalled()
    expect(screen.queryByText(/sucesso/)).not.toBeInTheDocument()
  })

  it('no modo mailto, abre o cliente de e-mail e NÃO declara sucesso de envio', async () => {
    wrap(<ContactForm channels={withEmail} />)
    await fillForm()
    await userEvent.click(screen.getByRole('button', { name: 'Abrir no meu e-mail' }))
    expect(openMailClient).toHaveBeenCalledOnce()
    expect(vi.mocked(openMailClient).mock.calls[0][0]).toMatch(/^mailto:contato@example\.com\?subject=Oportunidade&body=/)
    expect(screen.getByRole('status')).toHaveTextContent('O envio só é concluído quando você enviá-la por lá')
    expect(screen.queryByText(/enviada com sucesso/)).not.toBeInTheDocument()
  })

  it('com Formspree, informa sucesso somente quando o serviço confirma', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true })
    vi.stubGlobal('fetch', fetchMock)
    wrap(<ContactForm channels={{ ...withEmail, formEndpoint: 'https://formspree.io/f/abc' }} />)
    await fillForm()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar mensagem' }))
    expect(await screen.findByText(/Mensagem enviada com sucesso/)).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledOnce()
    expect(screen.getByLabelText('Nome')).toHaveValue('')
    vi.unstubAllGlobals()
  })

  it('com Formspree, mostra erro (e mantém os dados) quando o envio falha', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    wrap(<ContactForm channels={{ ...withEmail, formEndpoint: 'https://formspree.io/f/abc' }} />)
    await fillForm()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar mensagem' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível enviar a mensagem')
    expect(screen.queryByText(/enviada com sucesso/)).not.toBeInTheDocument()
    expect(screen.getByLabelText('Nome')).toHaveValue('Maria Teste')
    vi.unstubAllGlobals()
  })

  it('não envia se o campo-isca estiver preenchido', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const { container } = wrap(<ContactForm channels={{ ...withEmail, formEndpoint: 'https://formspree.io/f/abc' }} />)
    await fillForm()
    const trap = container.querySelector('input[name="_gotcha"]') as HTMLInputElement
    await act(async () => {
      trap.focus()
      await userEvent.keyboard('spam')
    })
    await userEvent.click(screen.getByRole('button', { name: 'Enviar mensagem' }))
    expect(fetchMock).not.toHaveBeenCalled()
    expect(screen.queryByText(/enviada com sucesso/)).not.toBeInTheDocument()
    vi.unstubAllGlobals()
  })

  it('fica indisponível, sem erro, quando não há e-mail nem serviço configurados', () => {
    wrap(<ContactForm channels={none} />)
    expect(screen.getByText(/formulário está indisponível/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Enviar|Abrir/ })).not.toBeInTheDocument()
  })
})

describe('ContactChannels', () => {
  it('exibe o botão do WhatsApp e copia o e-mail', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    wrap(
      <ContactChannels
        channels={{ ...withEmail, whatsapp: { url: 'https://wa.me/5511912345678?text=oi', display: '+55 (11) 91234-5678' }, github: 'https://github.com/x' }}
      />,
    )
    const wa = screen.getByRole('link', { name: /Conversar pelo WhatsApp/ })
    expect(wa).toHaveAttribute('href', 'https://wa.me/5511912345678?text=oi')
    expect(wa).toHaveAttribute('target', '_blank')
    await userEvent.click(screen.getByRole('button', { name: 'Copiar e-mail' }))
    expect(writeText).toHaveBeenCalledWith('contato@example.com')
    expect(await screen.findByText('E-mail copiado!')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /LinkedIn/ })).not.toBeInTheDocument()
  })

  it('não quebra nem exibe botões inoperantes sem nenhum canal', () => {
    wrap(<ContactChannels channels={none} />)
    expect(screen.getByText('Os canais de contato serão divulgados em breve.')).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
