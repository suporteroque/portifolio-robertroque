# Segurança e privacidade

Prioridade absoluta do projeto: nada de informação institucional, pessoal de terceiros ou sigilosa.

## Princípios

- Repositório **novo e isolado**: não contém histórico, arquivos ou código de outros projetos, e os projetos originais não foram modificados.
- **Dados 100% sintéticos**, gerados por código (`demos/*/data.ts`, `utils/random.ts`), com nomes óbvios como "Registro 001". Não há dados reais anonimizados.
- **Sem backend, sem credenciais, sem `.env`.** O frontend não guarda segredos; o Formspree (opcional) usa um endpoint público.
- **Telas**: SISDAPE e Jeton usam cópias editadas de capturas reais, separadas das ilustrações em código (`components/projects/ScreenMock.tsx`). Mantenha os originais fora do repositório. Remova dos pixels logotipos institucionais, outros sistemas, usuários, perfis e identificadores. Substitua números, datas, gráficos e proporções por exemplos sintéticos identificados. Exporte um PNG sem metadados; não use desfoque nem sobreposição por CSS.
- **Cases**: apenas SISDAPE e Jeton usam nomes autorizados. Os demais são apresentados de forma genérica. Os trechos de código são exemplos escritos para o portfólio. Um teste automatizado (`data/data.test.ts`) bloqueia termos institucionais nos textos dos cases.
- O resumo profissional não cita órgãos, instituições, cargos internos nem dados funcionais.

## O que é proibido no repositório

Referências a órgãos/instituições; nomes reais de servidores; CPF, matrículas ou identificadores; dados funcionais ou previdenciários; salários e valores reais; informações de produção; endereços IP e URLs internas; credenciais, senhas ou tokens; arquivos `.env`; bancos de dados, backups e planilhas; código institucional não autorizado.

## Controles

| Controle | Como |
|---|---|
| `.gitignore` | Bloqueia `.env*`, chaves, bancos, planilhas, `.csv`, compactados, `.venv` e `node_modules` |
| `npm run security:scan` | Varre `src/`, `public/`, `docs/`, configuração e (opcionalmente) `dist/` procurando CPF/CNPJ, IPs, tokens, senhas, URLs internas, termos institucionais/funcionais genéricos, e-mails, telefones e arquivos proibidos. Termos específicos (nomes de órgãos, sistemas internos) são lidos de `.security-terms.local`, arquivo local **não versionado** |
| CI | O workflow executa a varredura antes de publicar |
| Dependências | `npm audit` (0 vulnerabilidades na última execução) |
| Links externos | `target="_blank"` sempre com `rel="noopener noreferrer"`; URLs externas validadas por domínio e `https` |
| Formulário | Sem credenciais; validação; campo-isca anti-spam; sucesso só quando o serviço confirma |

## Dados públicos intencionais

Em `src/config/site.config.ts` estão o e-mail, o WhatsApp, o GitHub e o LinkedIn informados pelo titular para contato. Eles ficam públicos no site e no repositório. A varredura permite contatos **somente** nesse arquivo.

## Antes de cada publicação

```bash
npm run lint && npm test && npm run build && npm run security:scan -- dist
git status        # conferir arquivos
git diff --staged # conferir conteúdo
```

## Limitações

A varredura não lê o conteúdo visual dos PNGs. Revise cada imagem em tamanho integral, inclusive as miniaturas e os arquivos gerados no build, e confirme a autorização do titular antes de publicar.
