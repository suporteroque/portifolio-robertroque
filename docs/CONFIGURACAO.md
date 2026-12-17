# Configuração

## Contato e identidade

Edite apenas [`src/config/site.config.ts`](../src/config/site.config.ts):

```ts
export const siteConfig: SiteConfig = {
  name: 'Seu Nome',
  contact: {
    email: '',                       // e-mail público
    github: '',                      // https://github.com/usuario
    linkedin: '',                    // https://www.linkedin.com/in/usuario
    whatsapp: {
      number: '',                    // somente dígitos: país + DDD + número (ex.: 5511912345678)
      messages: { pt: '...', en: '...' },
    },
    formspreeEndpoint: '',           // https://formspree.io/f/SEU_ID (opcional)
  },
}
```

### Regras

- **Todos os campos são opcionais.** Vazio ou inválido ⇒ o canal some da interface; nada quebra.
- **WhatsApp:** o número é validado (10 a 15 dígitos). O link gerado é `https://wa.me/NUMERO?text=<mensagem codificada com encodeURIComponent>`. Sem número válido, nem o botão flutuante nem o botão da página de Contato são exibidos.
- **GitHub/LinkedIn:** só são aceitas URLs `https` nos domínios `github.com` e `linkedin.com`.
- **Formspree:** só `https` em `formspree.io`.

### Formulário de contato

| Configuração | Comportamento |
|---|---|
| `formspreeEndpoint` preenchido | Envia por `fetch`. Exibe "enviado" **somente** se o serviço responder 2xx; em falha mostra erro e mantém os dados. |
| Apenas `email` | Abre o aplicativo de e-mail (`mailto:`) e avisa que o envio só se conclui por lá. Não declara sucesso. |
| Nenhum dos dois | Formulário indisponível, com aviso. |

Para usar o Formspree: crie um formulário em <https://formspree.io>, copie o endpoint e cole em `formspreeEndpoint`. O endpoint é público por natureza; **não** coloque chaves privadas no frontend.

> **Privacidade:** tudo que estiver neste arquivo ficará público no site e no repositório.

## Conteúdo

| Arquivo | Conteúdo |
|---|---|
| `src/data/about.ts` | Resumo, trajetória e princípios (PT/EN) |
| `src/data/specialties.ts` | Áreas de atuação |
| `src/data/technologies.ts` | Tecnologias por grupo |
| `src/data/projects/*.ts` | Cases, ilustrações (`screens`), capturas opcionais (`captures`) e `index.ts` (ordem, destaques) |
| `src/assets/projects/` | Somente imagens tratadas conforme [Segurança](SEGURANCA.md). Importe cada PNG no case e informe `id`, `src`, `caption` e `alt` (textos em PT/EN). A primeira captura é a capa e abre a galeria. |
| `src/demos/registry.ts` | Demonstrações interativas; cada case aponta para as suas em `demos: [...]` |
| `src/i18n/{pt,en}.ts` | Textos da interface |

## Nome do repositório e `base`

O `base` do Vite (`vite.config.ts`, constante `REPO_BASE`) deve ser igual ao nome do repositório no GitHub: hoje `/portifolio-robertroque/`. Se o repositório for renomeado, altere somente essa constante; o `public/404.html` não depende do nome (site de projeto = 1 segmento de caminho).
