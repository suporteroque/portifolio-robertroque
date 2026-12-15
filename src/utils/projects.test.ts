import { filterProjects, formatCount, listCategories, listTechnologies } from '@/utils/projects'
import { projects } from '@/data/projects'

describe('filterProjects', () => {
  it('sem filtros retorna todos', () => {
    expect(filterProjects(projects, { category: null, technology: null })).toHaveLength(4)
  })
  it('filtra por categoria', () => {
    const r = filterProjects(projects, { category: 'dashboard', technology: null })
    expect(r.map((p) => p.slug)).toEqual(['dashboard-executivo'])
  })
  it('filtra por tecnologia', () => {
    const r = filterProjects(projects, { category: null, technology: 'DuckDB' })
    expect(r.map((p) => p.slug)).toEqual(['integracao-de-dados'])
  })
  it('combina categoria e tecnologia (E lógico) e pode retornar vazio', () => {
    expect(filterProjects(projects, { category: 'automation', technology: 'DuckDB' })).toEqual([])
    expect(filterProjects(projects, { category: 'automation', technology: 'Selenium' })).toHaveLength(1)
  })
})

describe('listagens e formatação', () => {
  it('lista categorias e tecnologias únicas', () => {
    expect(listCategories(projects)).toHaveLength(4)
    const techs = listTechnologies(projects)
    expect(new Set(techs).size).toBe(techs.length)
    expect(techs).toContain('Playwright')
  })
  it('formata o contador', () => {
    expect(formatCount('{count} projetos', 3)).toBe('3 projetos')
  })
})
