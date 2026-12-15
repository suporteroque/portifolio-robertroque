import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  normalizeExternalUrl,
  normalizeWhatsAppNumber,
  resolveContactChannels,
} from '@/utils/contact'

describe('normalizeWhatsAppNumber', () => {
  it('remove separadores e aceita formato internacional', () => {
    expect(normalizeWhatsAppNumber('+55 (11) 91234-5678')).toBe('5511912345678')
  })
  it.each([undefined, '', 'abc', '123', '55119123456781234567'])('rejeita %s', (v) => {
    expect(normalizeWhatsAppNumber(v)).toBeNull()
  })
})

describe('buildWhatsAppUrl', () => {
  it('codifica a mensagem com encodeURIComponent', () => {
    const msg = 'Olá, Robert! Tudo bem?'
    expect(buildWhatsAppUrl('5511912345678', msg)).toBe(
      `https://wa.me/5511912345678?text=${encodeURIComponent(msg)}`,
    )
  })
  it('retorna null sem número válido', () => {
    expect(buildWhatsAppUrl('', 'oi')).toBeNull()
  })
})

describe('buildMailtoUrl', () => {
  it('valida o e-mail e codifica parâmetros', () => {
    expect(buildMailtoUrl('a@example.com', 'Olá & tchau')).toBe('mailto:a@example.com?subject=Ol%C3%A1%20%26%20tchau')
    expect(buildMailtoUrl('invalido')).toBeNull()
  })
})

describe('normalizeExternalUrl', () => {
  it('aceita somente https em hosts permitidos', () => {
    expect(normalizeExternalUrl('https://github.com/user', ['github.com'])).toBe('https://github.com/user')
    expect(normalizeExternalUrl('https://www.linkedin.com/in/x', ['linkedin.com'])).toContain('linkedin.com')
    expect(normalizeExternalUrl('http://github.com/user', ['github.com'])).toBeNull()
    expect(normalizeExternalUrl('https://evil.com/github.com', ['github.com'])).toBeNull()
    expect(normalizeExternalUrl('javascript:alert(1)', ['github.com'])).toBeNull()
  })
})

describe('resolveContactChannels', () => {
  it('não lança erro com configuração ausente ou vazia', () => {
    for (const cfg of [undefined, {}, { whatsapp: {}, email: '', github: '' }]) {
      const c = resolveContactChannels(cfg, 'pt')
      expect(c).toEqual({ email: null, whatsapp: null, github: null, linkedin: null, formEndpoint: null })
    }
  })
  it('usa a mensagem do idioma e cai para PT quando falta tradução', () => {
    const cfg = { whatsapp: { number: '5511912345678', messages: { pt: 'oi' } } }
    expect(resolveContactChannels(cfg, 'en').whatsapp?.url).toBe('https://wa.me/5511912345678?text=oi')
    expect(resolveContactChannels(cfg, 'pt').whatsapp?.display).toBe('+55 (11) 91234-5678')
  })
})
