import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import { l } from '@/data/projects/helpers'
import type { Localized } from '@/types/content'

export interface DemoEntry {
  title: Localized
  Component: LazyExoticComponent<ComponentType>
}

/** Cada demonstração é um módulo independente, carregado sob demanda (code splitting). */
export const demoRegistry: Record<string, DemoEntry> = {
  'sistema-de-gestao': {
    title: l('Gestão de registros', 'Record management'),
    Component: lazy(() => import('@/demos/management/ManagementDemo')),
  },
  'automacao-de-processos': {
    title: l('Execução de automação', 'Automation run'),
    Component: lazy(() => import('@/demos/automation/AutomationDemo')),
  },
  'dashboard-executivo': {
    title: l('Painel analítico', 'Analytics dashboard'),
    Component: lazy(() => import('@/demos/dashboard/DashboardDemo')),
  },
  'integracao-de-dados': {
    title: l('Pipeline ETL', 'ETL pipeline'),
    Component: lazy(() => import('@/demos/etl/EtlDemo')),
  },
}
