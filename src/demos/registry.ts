import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

/** Cada demonstração é um módulo independente, carregado sob demanda (code splitting). */
export const demoRegistry: Record<string, LazyExoticComponent<ComponentType>> = {
  'sistema-de-gestao': lazy(() => import('@/demos/management/ManagementDemo')),
  'automacao-de-processos': lazy(() => import('@/demos/automation/AutomationDemo')),
  'dashboard-executivo': lazy(() => import('@/demos/dashboard/DashboardDemo')),
  'integracao-de-dados': lazy(() => import('@/demos/etl/EtlDemo')),
}
