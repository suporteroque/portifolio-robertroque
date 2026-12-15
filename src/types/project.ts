import type { LucideIcon } from 'lucide-react'
import type { Localized } from '@/types/content'

export type ProjectCategoryId = 'management' | 'automation' | 'dashboard' | 'data-integration'

export interface ArchitectureStep {
  title: Localized
  description: Localized
}

export interface GalleryImage {
  src: string
  alt: Localized
  caption: Localized
}

export interface CodeSnippet {
  language: string
  title: Localized
  code: string
}

export interface Project {
  slug: string
  category: ProjectCategoryId
  icon: LucideIcon
  title: Localized
  categoryLabel: Localized
  summary: Localized
  technologies: string[]
  problem: Localized
  solution: Localized
  architecture: ArchitectureStep[]
  features: Localized<string[]>
  gallery: GalleryImage[]
  challenges: Localized<string[]>
  /** Resultados conceituais e qualitativos; nunca métricas reais. */
  outcomes: Localized<string[]>
  snippet: CodeSnippet
}
