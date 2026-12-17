# Arquitetura

## Visão geral

SPA em React + TypeScript, sem backend. Todo o conteúdo é estático e as demonstrações calculam tudo no navegador.

```
main.tsx → I18nProvider → BrowserRouter(basename = BASE_URL) → App (rotas)
```

### Rotas

| Rota | Layout | Página |
|---|---|---|
| `/` | MainLayout | Home |
| `/sobre` | MainLayout | Sobre |
| `/projetos` | MainLayout | Catálogo (filtros em `?categoria=&tecnologia=`) |
| `/projetos/:slug` | MainLayout | Detalhes do case (galeria de capturas revisadas quando disponíveis, ilustrações e demonstrações relacionadas) |
| `/tecnologias` | MainLayout | Tecnologias |
| `/contato` | MainLayout | Contato |
| `/demo/:slug` | DemoLayout | Demonstração interativa |
| `*` | MainLayout | 404 |

O `DemoLayout` mantém o aviso permanente de ambiente demonstrativo e o botão "Voltar ao portfólio". O botão flutuante do WhatsApp não aparece nas demos.

## Camadas

- **`config/`** – único ponto de edição de identidade e contatos.
- **`data/`** – conteúdo bilíngue (`Localized<T>`), separado da interface.
- **`i18n/`** – dicionário PT tipado; o EN precisa ter exatamente as mesmas chaves (checado pelo TypeScript). Textos das demos ficam junto de cada demo (`strings.ts`).
- **`components/`** – UI reutilizável. **`pages/`** compõem componentes e dados.
- **`demos/`** – cada demo é um módulo independente: `logic.ts` (funções puras), `data.ts` (dados sintéticos), `strings.ts` e o componente. `demos/shared/` tem a máquina de simulação, UI e estilos comuns.
- **`utils/`** – regras puras e testáveis (contato, formulário, filtros, `random`).

## Decisões

- **Tema e idioma:** tema via classe `dark` no `<html>` (script em `index.html` evita "flash"); preferências em `localStorage`, com falha tolerada.
- **Demonstrações em code splitting:** `React.lazy` + `Suspense` + `ErrorBoundary` (`demos/registry.ts`). O Recharts só é baixado na demo do Dashboard.
- **Dados sintéticos determinísticos:** gerador pseudoaleatório com semente fixa (`utils/random.ts`); mesmos dados a cada execução, sem `fetch`.
- **Indicadores consistentes:** no Dashboard, KPIs, gráficos e tabela derivam da mesma lista filtrada (`demos/dashboard/logic.ts`), com testes de consistência.
- **Simulações:** máquina de estados pura (`demos/shared/simulation.ts`) acionada por `useTicker`; testável sem timers reais.
- **Contato sem backend:** `utils/contact.ts` valida e monta `wa.me`, `mailto` e URLs; canais ausentes viram `null` e a UI os omite.
- **Roteamento no GitHub Pages:** BrowserRouter com `basename` + `public/404.html` e script em `index.html` que restauram a rota após atualização direta (ver [PUBLICACAO.md](PUBLICACAO.md)).

## Qualidade

- TypeScript estrito; ESLint com `typescript-eslint`, `react-hooks` e `jsx-a11y`.
- Vitest + Testing Library cobrindo lógica, páginas, formulários e demos.
- Auditoria de acessibilidade com axe-core (ferramenta de desenvolvimento, não incluída no site).
