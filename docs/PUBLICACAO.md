# Publicação no GitHub Pages

URL final prevista: `https://suporteroque.github.io/portifolio-robertroque/`

## Como funciona

- O Vite usa `base: '/portifolio-robertroque/'`; o React Router usa `basename` a partir de `import.meta.env.BASE_URL`.
- O workflow `.github/workflows/deploy.yml` executa `npm ci` → `lint` → `test` → `build` (+ varredura de segurança) e publica `dist/` com as ações oficiais de Pages. Usa apenas o `GITHUB_TOKEN` do próprio Actions (nenhum segredo).

## Rotas internas e atualização direta (F5)

O GitHub Pages não conhece rotas de SPA. Para `/portifolio-robertroque/projetos` funcionar ao abrir direto ou atualizar:

1. `public/404.html` converte `/repo/rota` em `/repo/?/rota` e redireciona.
2. Um script em `index.html` restaura a rota original com `history.replaceState` antes do React iniciar.

Isso só é verificável de verdade depois de publicado. Teste: abra `https://suporteroque.github.io/portifolio-robertroque/projetos/dashboard-executivo` em uma aba nova e atualize a página.

## Passo a passo (somente com autorização)

1. Criar o repositório **público** `portifolio-robertroque` na conta `suporteroque`.
2. Em **Settings → Pages → Build and deployment → Source**, escolher **GitHub Actions**.
3. Antes do primeiro push, rodar localmente: `npm run lint && npm test && npm run build && npm run security:scan -- dist`.
4. `git init`, revisar `git status` e `git diff --staged` (ver o que será publicado), commit e push na branch `main`.
5. Acompanhar a aba **Actions** até o deploy concluir.

## Pós-publicação

- Abrir o site e conferir: troca de tema/idioma, as 4 demos, botões do WhatsApp e links externos.
- Testar atualização direta em uma rota interna.
- Se mudar o nome do repositório, atualizar `REPO_BASE` em `vite.config.ts`.
