import { projects } from '@/data/projects'
import { demoRegistry } from '@/demos/registry'
import { technologyGroups } from '@/data/technologies'

describe('consistência dos dados', () => {
  const known = new Set(technologyGroups.flatMap((g) => g.items.map((i) => i.name)))

  it('toda tecnologia citada em um projeto existe na página de Tecnologias', () => {
    for (const p of projects) {
      for (const tech of p.technologies) expect(known, `${p.slug}: ${tech}`).toContain(tech)
    }
  })

  it('slugs são únicos e as 3 categorias estão presentes', () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length)
    expect([...new Set(projects.map((p) => p.category))].sort()).toEqual(['automation', 'data', 'systems'])
  })

  it('todo projeto tem telas com textos PT/EN e IDs únicos', () => {
    for (const p of projects) {
      expect(p.screens.length, p.slug).toBeGreaterThan(0)
      expect(new Set(p.screens.map((s) => s.id)).size, p.slug).toBe(p.screens.length)
      for (const s of p.screens) {
        expect(s.alt.pt && s.alt.en && s.caption.pt && s.caption.en, `${p.slug}/${s.id}`).toBeTruthy()
      }
    }
  })

  it('demonstrações referenciadas existem e toda demo está ligada a algum projeto', () => {
    const referenced = new Set(projects.flatMap((p) => p.demos ?? []))
    for (const slug of referenced) expect(demoRegistry, slug).toHaveProperty(slug)
    for (const slug of Object.keys(demoRegistry)) expect(referenced, slug).toContain(slug)
  })

  it('o conteúdo dos cases não contém referências institucionais ou funcionais', () => {
    const forbidden = /(secretaria|governo|folha de pagamento|sal[aá]rio|servidor(es)?\b|matr[ií]cula|masp|\bcpf\b|\.gov\.br)/i
    const text = JSON.stringify(projects, (key, value) => (key === 'icon' ? undefined : value))
    expect(text.match(forbidden)?.[0]).toBeUndefined()
  })
})
