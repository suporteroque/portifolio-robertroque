import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { WhatsAppFloat } from '@/components/contact/WhatsAppFloat'
import { I18nProvider } from '@/i18n/I18nProvider'

vi.mock('@/config/site.config', () => ({
  siteConfig: { name: 'X', contact: { whatsapp: { number: '' } } },
}))

describe('WhatsAppFloat sem número configurado', () => {
  it('não renderiza nenhum botão inoperante', () => {
    render(
      <I18nProvider>
        <MemoryRouter>
          <WhatsAppFloat />
        </MemoryRouter>
      </I18nProvider>,
    )
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })
})
