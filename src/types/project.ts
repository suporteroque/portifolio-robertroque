import type { LucideIcon } from 'lucide-react'
import type { Localized } from '@/types/content'

export type ProjectCategoryId = 'automation' | 'systems' | 'data'
export type Tone = 'muted' | 'ok' | 'warn' | 'err' | 'info'

export interface ArchitectureStep {
  title: Localized
  description: Localized
}

interface GalleryItem {
  id: string
  caption: Localized
  alt: Localized
}

export interface ProjectCapture extends GalleryItem {
  src: string
}

interface ScreenBase extends GalleryItem {
  windowTitle: Localized
}

export interface TerminalScreen extends ScreenBase {
  kind: 'terminal'
  /** `mainframe` = fundo preto/verde (terminal de tela cheia); `console` = log moderno. */
  style: 'mainframe' | 'console'
  lines: { text: string; tone?: Tone }[]
}

export interface TableScreen extends ScreenBase {
  kind: 'table'
  columns: Localized<string[]>
  rows: string[][]
  /** Coluna cujo valor recebe cor (por exemplo, status). */
  statusColumn?: { index: number; tones: Record<string, Tone> }
}

export interface DashboardScreen extends ScreenBase {
  kind: 'dashboard'
  kpis: { label: Localized; value: string }[]
  bars: number[]
  barsLabel: Localized
}

export interface FlowScreen extends ScreenBase {
  kind: 'flow'
  steps: { label: Localized; state: 'done' | 'active' | 'pending' }[]
}

export type Screen = TerminalScreen | TableScreen | DashboardScreen | FlowScreen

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
  /** Somente cópias revisadas. A primeira é a capa do projeto. */
  captures?: ProjectCapture[]
  screens: Screen[]
  challenges: Localized<string[]>
  /** Resultados conceituais e qualitativos; nunca métricas reais. */
  outcomes: Localized<string[]>
  snippet: CodeSnippet
  /** Demonstrações interativas relacionadas (slugs de `demos/registry.ts`). */
  demos?: string[]
}
