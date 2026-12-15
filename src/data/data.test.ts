import { projects } from '@/data/projects'
import { technologyGroups } from '@/data/technologies'

describe('consistência dos dados', () => {
  const known = new Set(technologyGroups.flatMap((g) => g.items.map((i) => i.name)))

  it('toda tecnologia citada em um projeto existe na página de Tecnologias', () => {
    for (const p of projects) {
      for (const tech of p.technologies) expect(known, `${p.slug}: ${tech}`).toContain(tech)
    }
  })

  it('slugs dos projetos são únicos e as 4 categorias estão presentes', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length)
    expect(projects.map((p) => p.category).sort()).toEqual(['automation', 'dashboard', 'data-integration', 'management'])
  })
})
