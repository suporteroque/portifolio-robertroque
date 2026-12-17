# Portfólio · Robert Martins Roque

Portfólio profissional de desenvolvimento de sistemas, automação, integração de dados e dashboards, com quatro demonstrações interativas que rodam 100% no navegador.

> **Aviso:** os projetos exibidos são **cases baseados em trabalhos reais, descritos de forma anonimizada** (sem nomes de órgãos ou sistemas internos, sem dados e sem regras de negócio). As telas são **recriadas com dados sintéticos** e as demonstrações interativas usam **exclusivamente dados fictícios**; nada acessa sistemas, bancos ou serviços reais.

## Destaques

- **Interface:** tema escuro (padrão) e claro, português e inglês, responsiva e acessível (auditada com axe-core, sem violações WCAG 2.1 AA).
- **Catálogo de 9 cases** (automação, sistemas e dados) com filtros por categoria e tecnologia (persistidos na URL) e páginas de detalhes completas: problema, solução, arquitetura, telas recriadas, desafios, resultados qualitativos e código genérico.
- **4 demonstrações interativas** independentes, carregadas sob demanda:
  | Demonstração | O que mostra |
  |---|---|
  | Sistema de Gestão | Dashboard, CRUD, busca, filtros, paginação e projeção |
  | Automação de Processos | Execução em etapas, progresso, logs, nova tentativa e reinício |
  | Dashboard Executivo | KPIs, gráficos (Recharts), filtros e detalhamento, com cálculo único dos indicadores |
  | Integração de Dados | Pipeline ETL, antes/depois, rejeições e relatório de qualidade |
- **Contato** sem backend: WhatsApp (`wa.me`), e-mail (copiar/`mailto`) e formulário via `mailto` ou Formspree.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS 4 · React Router · Recharts · Lucide / React Icons · Vitest + Testing Library · ESLint.

## Começando

Requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev        # http://localhost:5173/portifolio-robertroque/
```

| Comando | Descrição |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Verificação de tipos + build de produção (`dist/`) |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | ESLint (inclui regras de acessibilidade) |
| `npm test` | Testes unitários e de interface |
| `npm run security:scan` | Varredura de dados sensíveis (use `-- dist` para incluir o build) |

## Configuração

Todos os dados de contato e a identidade ficam em [`src/config/site.config.ts`](src/config/site.config.ts). Campos vazios ou inválidos são simplesmente ocultados, sem erros. Veja [docs/CONFIGURACAO.md](docs/CONFIGURACAO.md).

## Estrutura

```
src/
  assets/       recursos importados pelo código
  components/   ui/, layout/, projects/, contact/, home/
  config/       site.config.ts (contato e identidade)
  data/         conteúdo (projetos, tecnologias, sobre)
  demos/        management/, automation/, dashboard/, etl/, shared/
  hooks/        useI18n, useTheme, useProjectFilters, ...
  i18n/         dicionários PT/EN
  layouts/      MainLayout, DemoLayout
  pages/        Home, About, Projects, ProjectDetail, Technologies, Contact, Demo
  types/        tipos compartilhados
  utils/        contato, validação, filtros, gerador pseudoaleatório
public/          404.html e favicon
docs/           documentação
scripts/        security-scan.mjs
```

Mais detalhes em [docs/ARQUITETURA.md](docs/ARQUITETURA.md).

## Publicação

O site é publicado no GitHub Pages por GitHub Actions. Veja [docs/PUBLICACAO.md](docs/PUBLICACAO.md).

## Segurança e privacidade

O projeto foi construído sem dados reais, credenciais ou referências institucionais, e possui uma varredura automatizada. Veja [docs/SEGURANCA.md](docs/SEGURANCA.md).
