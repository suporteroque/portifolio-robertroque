import { LayoutDashboard } from 'lucide-react'
import type { Project } from '@/types/project'
import { asset } from '@/utils/assets'

export const managementProject: Project = {
  slug: 'sistema-de-gestao',
  category: 'management',
  icon: LayoutDashboard,
  title: { pt: 'Sistema de Gestão e Projeções', en: 'Management and Projections System' },
  categoryLabel: { pt: 'Sistemas de gestão', en: 'Management systems' },
  summary: {
    pt: 'Conceito de sistema para cadastro, acompanhamento e projeção de registros, com API, interface e banco relacional.',
    en: 'Concept of a system for registering, tracking and projecting records, with an API, interface and relational database.',
  },
  technologies: ['Python', 'FastAPI', 'Streamlit', 'PostgreSQL'],
  problem: {
    pt: 'Equipes que acompanham grandes volumes de registros em planilhas dispersas têm dificuldade para consultar, atualizar e projetar informações de forma consistente.',
    en: 'Teams that track large volumes of records in scattered spreadsheets struggle to query, update and project information consistently.',
  },
  solution: {
    pt: 'Um sistema web com API, interface de consulta e banco relacional centraliza o cadastro e o acompanhamento dos registros e oferece projeções simples a partir dos dados cadastrados.',
    en: 'A web system with an API, query interface and relational database centralizes record registration and tracking, and offers simple projections based on the stored data.',
  },
  architecture: [
    {
      title: { pt: 'Interface', en: 'Interface' },
      description: { pt: 'Streamlit: telas de consulta, cadastro e painéis.', en: 'Streamlit: query, registration and dashboard screens.' },
    },
    {
      title: { pt: 'API', en: 'API' },
      description: { pt: 'FastAPI: regras de negócio, validação e endpoints REST.', en: 'FastAPI: business rules, validation and REST endpoints.' },
    },
    {
      title: { pt: 'Acesso a dados', en: 'Data access' },
      description: { pt: 'Modelos e consultas para o banco relacional.', en: 'Models and queries for the relational database.' },
    },
    {
      title: { pt: 'Banco de dados', en: 'Database' },
      description: { pt: 'PostgreSQL: armazenamento relacional dos registros.', en: 'PostgreSQL: relational storage for the records.' },
    },
  ],
  features: {
    pt: [
      'Dashboard com indicadores',
      'Cadastro, edição e exclusão de registros (CRUD)',
      'Busca, filtros e paginação',
      'Detalhamento de cada registro',
      'Projeções simples por período',
    ],
    en: [
      'Dashboard with indicators',
      'Create, edit and delete records (CRUD)',
      'Search, filters and pagination',
      'Detailed view of each record',
      'Simple projections by period',
    ],
  },
  gallery: [
    {
      src: asset('images/projects/sistema-de-gestao-1.svg'),
      alt: { pt: 'Ilustração de um dashboard com indicadores, gráfico de linha e tabela', en: 'Illustration of a dashboard with indicators, a line chart and a table' },
      caption: { pt: 'Dashboard de indicadores', en: 'Indicators dashboard' },
    },
    {
      src: asset('images/projects/sistema-de-gestao-2.svg'),
      alt: { pt: 'Ilustração de uma lista de registros com busca, status e paginação', en: 'Illustration of a record list with search, status and pagination' },
      caption: { pt: 'Lista de registros com busca e paginação', en: 'Record list with search and pagination' },
    },
    {
      src: asset('images/projects/sistema-de-gestao-3.svg'),
      alt: { pt: 'Ilustração de um formulário ao lado de um gráfico de projeção', en: 'Illustration of a form next to a projection chart' },
      caption: { pt: 'Detalhe do registro e projeção', en: 'Record detail and projection' },
    },
  ],
  challenges: {
    pt: [
      'Modelar entidades e relacionamentos de forma flexível',
      'Validar os dados na entrada e manter a API consistente',
      'Manter paginação e filtros eficientes em tabelas grandes',
    ],
    en: [
      'Modeling entities and relationships flexibly',
      'Validating input data and keeping the API consistent',
      'Keeping pagination and filters efficient on large tables',
    ],
  },
  outcomes: {
    pt: [
      'Informação centralizada em uma única fonte',
      'Consultas e atualizações mais simples de realizar',
      'Base preparada para evoluir com novos indicadores',
    ],
    en: [
      'Information centralized in a single source',
      'Simpler queries and updates',
      'A foundation ready to grow with new indicators',
    ],
  },
  snippet: {
    language: 'python',
    title: { pt: 'Endpoint paginado (FastAPI)', en: 'Paginated endpoint (FastAPI)' },
    code: `from fastapi import FastAPI, Query
from pydantic import BaseModel

app = FastAPI(title="Records (demo)")


class Record(BaseModel):
    id: int
    name: str
    status: str


FAKE_DB = [Record(id=i, name=f"Record {i:03d}", status="active") for i in range(1, 51)]


@app.get("/records")
def list_records(page: int = Query(1, ge=1), size: int = Query(10, ge=1, le=50)):
    start = (page - 1) * size
    return {"total": len(FAKE_DB), "items": FAKE_DB[start : start + size]}
`,
  },
}
