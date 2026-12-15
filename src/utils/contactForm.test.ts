import {
  buildContactMailto,
  sendToFormspree,
  validateContactForm,
  type ContactFormValues,
} from '@/utils/contactForm'

const valid: ContactFormValues = {
  name: 'Maria Teste',
  email: 'maria@example.com',
  subject: 'Oportunidade',
  message: 'Gostaria de conversar sobre uma vaga.',
}

describe('validateContactForm', () => {
  it('aceita dados válidos', () => {
    expect(validateContactForm(valid)).toEqual({})
  })
  it('aponta cada campo inválido', () => {
    expect(validateContactForm({ name: ' a ', email: 'x@y', subject: 'ab', message: 'curta' })).toEqual({
      name: 'short',
      email: 'invalid',
      subject: 'short',
      message: 'short',
    })
  })
  it('limita o tamanho máximo', () => {
    expect(validateContactForm({ ...valid, message: 'x'.repeat(2001) }).message).toBe('long')
  })
})

describe('buildContactMailto', () => {
  it('codifica assunto e corpo, incluindo remetente', () => {
    const url = buildContactMailto('dest@example.com', valid)!
    expect(url.startsWith('mailto:dest@example.com?subject=Oportunidade&body=')).toBe(true)
    expect(decodeURIComponent(url)).toContain('— Maria Teste <maria@example.com>')
  })
  it('retorna null sem destinatário válido', () => {
    expect(buildContactMailto('', valid)).toBeNull()
  })
})

describe('sendToFormspree', () => {
  const endpoint = 'https://formspree.io/f/abc'
  it('retorna true apenas quando a resposta é ok', async () => {
    const ok = vi.fn().mockResolvedValue({ ok: true })
    expect(await sendToFormspree(endpoint, valid, { fetchFn: ok })).toBe(true)
    expect(ok).toHaveBeenCalledWith(endpoint, expect.objectContaining({ method: 'POST' }))
    const body = JSON.parse(ok.mock.calls[0][1].body)
    expect(body).toEqual({ name: 'Maria Teste', email: 'maria@example.com', subject: 'Oportunidade', message: valid.message })
  })
  it('retorna false em erro HTTP ou de rede, sem lançar exceção', async () => {
    expect(await sendToFormspree(endpoint, valid, { fetchFn: vi.fn().mockResolvedValue({ ok: false }) })).toBe(false)
    expect(await sendToFormspree(endpoint, valid, { fetchFn: vi.fn().mockRejectedValue(new Error('rede')) })).toBe(false)
  })
})
