import { Layers } from 'lucide-react'
import { l, ls } from '@/data/projects/helpers'
import type { Project } from '@/types/project'

export const managementPlatform: Project = {
  slug: 'plataforma-de-gestao-e-analise',
  category: 'systems',
  icon: Layers,
  title: l('Plataforma de Gestão e Análise de Pessoal', 'People Management and Analytics Platform'),
  categoryLabel: l('Sistemas', 'Systems'),
  summary: l(
    'Sistema web com API em FastAPI, banco PostgreSQL e interface em Streamlit, com módulos de consulta, benefícios, afastamentos, remuneração, previsões e painéis analíticos.',
    'Web system with a FastAPI API, PostgreSQL database and Streamlit interface, with modules for queries, benefits, leaves, compensation, forecasts and analytical dashboards.',
  ),
  technologies: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Streamlit', 'Pandas', 'Plotly', 'DuckDB', 'JWT'],
  problem: l(
    'Informações de gestão de pessoal estavam espalhadas em planilhas e consultas isoladas, dificultando consultas, análises e conferências consistentes.',
    'People-management information was scattered across spreadsheets and isolated queries, making consistent lookups, analysis and checks difficult.',
  ),
  solution: l(
    'Uma plataforma em camadas: módulos de domínio com modelos, schemas e CRUD sobre PostgreSQL, uma API FastAPI com autenticação por token e uma interface Streamlit com abas, filtros laterais, tabelas interativas e gráficos. Importações e conferências complementam as consultas.',
    'A layered platform: domain modules with models, schemas and CRUD over PostgreSQL, a FastAPI API with token authentication and a Streamlit interface with tabs, side filters, interactive tables and charts. Imports and checks complement the queries.',
  ),
  architecture: [
    { title: l('Interface', 'Interface'), description: l('Streamlit: abas, filtros, tabelas e gráficos (Plotly/Altair), com cache de leitura.', 'Streamlit: tabs, filters, tables and charts (Plotly/Altair), with read caching.') },
    { title: l('API', 'API'), description: l('FastAPI + Pydantic: rotas por módulo e autenticação por token (JWT).', 'FastAPI + Pydantic: routes per module and token authentication (JWT).') },
    { title: l('Domínio e dados', 'Domain and data'), description: l('SQLAlchemy: modelos, schemas, CRUD e migrações.', 'SQLAlchemy: models, schemas, CRUD and migrations.') },
    { title: l('Banco', 'Database'), description: l('PostgreSQL; DuckDB em scripts de migração e análise.', 'PostgreSQL; DuckDB in migration and analysis scripts.') },
  ],
  features: ls(
    ['Painéis e quadros analíticos com filtros', 'Consultas detalhadas com períodos e previsões', 'Módulos de benefícios, afastamentos e remuneração', 'Importações e conferências de dados', 'Controle de acesso e administração', 'Suíte extensa de testes automatizados'],
    ['Dashboards and analytical boards with filters', 'Detailed lookups with periods and forecasts', 'Modules for benefits, leaves and compensation', 'Data imports and checks', 'Access control and administration', 'Extensive automated test suite'],
  ),
  screens: [
    {
      id: 'painel',
      kind: 'dashboard',
      windowTitle: l('Painel analítico', 'Analytics dashboard'),
      caption: l('Indicadores e evolução mensal (dados fictícios)', 'Indicators and monthly evolution (fictitious data)'),
      alt: l('Três indicadores e um gráfico de barras com a evolução mensal', 'Three indicators and a bar chart with the monthly evolution'),
      kpis: [
        { label: l('Registros', 'Records'), value: '1.240' },
        { label: l('Ativos', 'Active'), value: '86%' },
        { label: l('Pendências', 'Pending'), value: '37' },
      ],
      bars: [40, 52, 47, 61, 58, 70, 66, 74],
      barsLabel: l('Evolução mensal', 'Monthly evolution'),
    },
    {
      id: 'consulta',
      kind: 'table',
      windowTitle: l('Consulta detalhada', 'Detailed lookup'),
      caption: l('Tabela interativa com filtros laterais', 'Interactive table with side filters'),
      alt: l('Tabela com registro, categoria, período e situação', 'Table with record, category, period and status'),
      columns: ls(['Registro', 'Categoria', 'Período', 'Situação'], ['Record', 'Category', 'Period', 'Status']),
      rows: [
        ['REG-0001', 'Tipo A', '2025-01', 'ATIVO'],
        ['REG-0002', 'Tipo B', '2025-01', 'PENDENTE'],
        ['REG-0003', 'Tipo A', '2025-02', 'ATIVO'],
        ['REG-0004', 'Tipo C', '2025-02', 'ENCERRADO'],
      ],
      statusColumn: { index: 3, tones: { ATIVO: 'ok', PENDENTE: 'warn', ENCERRADO: 'muted' } },
    },
    {
      id: 'camadas',
      kind: 'flow',
      windowTitle: l('Arquitetura em camadas', 'Layered architecture'),
      caption: l('Da interface ao banco', 'From interface to database'),
      alt: l('Camadas: interface, API, domínio e banco de dados', 'Layers: interface, API, domain and database'),
      steps: [
        { label: l('Interface (Streamlit)', 'Interface (Streamlit)'), state: 'done' },
        { label: l('API (FastAPI + JWT)', 'API (FastAPI + JWT)'), state: 'done' },
        { label: l('Domínio (SQLAlchemy)', 'Domain (SQLAlchemy)'), state: 'done' },
        { label: l('Banco (PostgreSQL)', 'Database (PostgreSQL)'), state: 'done' },
      ],
    },
  ],
  challenges: ls(
    ['Organizar muitos módulos de domínio com camadas claras', 'Manter consultas de leitura rápidas na interface', 'Garantir qualidade com muitos testes e migrações controladas'],
    ['Organizing many domain modules with clear layers', 'Keeping read queries fast in the interface', 'Ensuring quality with many tests and controlled migrations'],
  ),
  outcomes: ls(
    ['Informação centralizada e consultável', 'Análises consistentes entre telas', 'Base estruturada para evoluir com novos módulos'],
    ['Centralized, queryable information', 'Consistent analyses across screens', 'A structured base to grow with new modules'],
  ),
  snippet: {
    language: 'python',
    title: l('Rota protegida por token (FastAPI)', 'Token-protected route (FastAPI)'),
    code: `from fastapi import Depends, FastAPI, HTTPException
from fastapi.security import OAuth2PasswordBearer

app = FastAPI(title="Platform (demo)")
oauth2 = OAuth2PasswordBearer(tokenUrl="token")


def current_user(token: str = Depends(oauth2)) -> str:
    if token != "demo-token":          # real apps verify a signed JWT here
        raise HTTPException(status_code=401, detail="invalid token")
    return "demo-user"


@app.get("/records")
def list_records(page: int = 1, user: str = Depends(current_user)):
    return {"user": user, "page": page, "items": []}
`,
  },
  demos: ['sistema-de-gestao', 'dashboard-executivo'],
}
