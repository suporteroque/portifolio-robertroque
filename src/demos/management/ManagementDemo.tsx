import { Plus, RotateCcw } from 'lucide-react'
import { useMemo, useReducer, useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { generateRecords } from '@/demos/management/data'
import {
  CATEGORIES,
  STATUSES,
  computeIndicators,
  filterRecords,
  paginate,
  projectNext,
  recordsReducer,
  toInput,
  type RecordFilters,
  type RecordInput,
  type RecordItem,
  type Status,
} from '@/demos/management/logic'
import { RecordForm } from '@/demos/management/RecordForm'
import { categoryLabel, managementStrings, statusLabel } from '@/demos/management/strings'
import { panelClass, smallButton, tdClass, thClass, type Tone } from '@/demos/shared/styles'
import { Field, SelectInput, TextInput } from '@/components/ui/Form'
import { KpiCard, StatusPill } from '@/demos/shared/ui'
import { useI18n } from '@/hooks/useI18n'

const PAGE_SIZE = 8
const statusTone: Record<Status, Tone> = { active: 'success', pending: 'warning', done: 'info', cancelled: 'danger' }
const EMPTY_INPUT: RecordInput = { name: '', owner: '', category: 'alpha', status: 'active', value: '', date: '' }

type FormState = { mode: 'create' } | { mode: 'edit'; record: RecordItem } | null

export default function ManagementDemo() {
  const { locale } = useI18n()
  const t = managementStrings[locale]
  const nf = useMemo(() => new Intl.NumberFormat(locale === 'pt' ? 'pt-BR' : 'en-US', { maximumFractionDigits: 0 }), [locale])
  const fmtDate = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString(locale === 'pt' ? 'pt-BR' : 'en-US')

  const [records, dispatch] = useReducer(recordsReducer, undefined, () => generateRecords())
  const [filters, setFilters] = useState<RecordFilters>({ query: '', status: 'all', category: 'all' })
  const [page, setPage] = useState(1)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [form, setForm] = useState<FormState>(null)
  const [toDelete, setToDelete] = useState<RecordItem | null>(null)
  const [message, setMessage] = useState('')

  const indicators = useMemo(() => computeIndicators(records), [records])
  const projection = useMemo(() => projectNext(records), [records])
  const maxProjection = Math.max(1, ...projection.map((p) => p.value))
  const filtered = useMemo(() => filterRecords(records, filters), [records, filters])
  const view = paginate(filtered, page, PAGE_SIZE)
  const selected = records.find((r) => r.id === selectedId) ?? null

  const updateFilters = (patch: Partial<RecordFilters>) => {
    setFilters((f) => ({ ...f, ...patch }))
    setPage(1)
  }

  const submit = (input: RecordInput) => {
    if (form?.mode === 'edit') {
      dispatch({ type: 'update', id: form.record.id, input })
      setMessage(t.msgUpdated)
    } else {
      dispatch({ type: 'add', input })
      setPage(1)
      setMessage(t.msgCreated)
    }
    setForm(null)
  }

  const confirmDelete = () => {
    if (!toDelete) return
    dispatch({ type: 'remove', id: toDelete.id })
    if (selectedId === toDelete.id) setSelectedId(null)
    setToDelete(null)
    setMessage(t.msgDeleted)
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-400">{t.intro}</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label={t.kpiTotal} value={nf.format(indicators.total)} />
        <KpiCard label={t.kpiActive} value={nf.format(indicators.active)} />
        <KpiCard label={t.kpiPending} value={nf.format(indicators.pending)} />
        <KpiCard label={t.kpiValue} value={nf.format(indicators.totalValue)} hint={`${t.kpiAverage}: ${nf.format(indicators.averageValue)} · ${t.kpiValueHint}`} />
      </div>

      <section className={panelClass} aria-labelledby="mg-projection">
        <h2 id="mg-projection" className="font-semibold">{t.projectionTitle}</h2>
        <p className="mt-1 text-xs text-slate-500">{t.projectionNote}</p>
        <ul className="mt-4 space-y-2">
          {projection.map((p) => (
            <li key={p.key} className="flex items-center gap-3 text-sm">
              <span className="w-16 font-mono text-xs text-slate-500">{p.key}</span>
              <span className="h-3 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                <span className="block h-full rounded-full bg-linear-to-r from-cyan-400 to-violet-500" style={{ width: `${(p.value / maxProjection) * 100}%` }} />
              </span>
              <span className="w-20 text-right">{nf.format(p.value)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={panelClass} aria-labelledby="mg-records">
        <div className="flex flex-wrap items-end gap-3">
          <h2 id="mg-records" className="sr-only">{t.tableCaption}</h2>
          <div className="min-w-56 flex-1">
            <Field label={t.search} htmlFor="mg-search">
              <TextInput id="mg-search" type="search" placeholder={t.searchPlaceholder} value={filters.query} onChange={(e) => updateFilters({ query: e.target.value })} />
            </Field>
          </div>
          <div className="w-40">
            <Field label={t.status} htmlFor="mg-status">
              <SelectInput id="mg-status" value={filters.status} onChange={(e) => updateFilters({ status: e.target.value as RecordFilters['status'] })}>
                <option value="all">{t.allF}</option>
                {STATUSES.map((s) => <option key={s} value={s}>{statusLabel(t, s)}</option>)}
              </SelectInput>
            </Field>
          </div>
          <div className="w-40">
            <Field label={t.category} htmlFor="mg-category">
              <SelectInput id="mg-category" value={filters.category} onChange={(e) => updateFilters({ category: e.target.value as RecordFilters['category'] })}>
                <option value="all">{t.allF}</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{categoryLabel(t, c)}</option>)}
              </SelectInput>
            </Field>
          </div>
          <Button onClick={() => setForm({ mode: 'create' })}>
            <Plus size={16} aria-hidden="true" />
            {t.newRecord}
          </Button>
        </div>

        <p role="status" aria-live="polite" className="mt-3 min-h-5 text-sm text-cyan-700 dark:text-cyan-300">{message}</p>

        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-176 border-collapse">
            <caption className="sr-only">{t.tableCaption}</caption>
            <thead className="border-b border-slate-200 dark:border-white/10">
              <tr>
                {[t.colId, t.colName, t.colCategory, t.colStatus, t.colValue, t.colDate, t.colActions].map((h) => (
                  <th key={h} scope="col" className={thClass}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/10">
              {view.items.map((r) => (
                <tr key={r.id} className={r.id === selectedId ? 'bg-cyan-500/5' : ''}>
                  <td className={`${tdClass} font-mono text-xs`}>{r.id}</td>
                  <td className={tdClass}>{r.name}</td>
                  <td className={tdClass}>{categoryLabel(t, r.category)}</td>
                  <td className={tdClass}><StatusPill tone={statusTone[r.status]}>{statusLabel(t, r.status)}</StatusPill></td>
                  <td className={tdClass}>{nf.format(r.value)}</td>
                  <td className={tdClass}>{fmtDate(r.date)}</td>
                  <td className={tdClass}>
                    <span className="flex gap-2">
                      <button type="button" className={smallButton} aria-label={`${t.details}: ${r.name}`} onClick={() => setSelectedId(r.id)}>{t.details}</button>
                      <button type="button" className={smallButton} aria-label={`${t.edit}: ${r.name}`} onClick={() => setForm({ mode: 'edit', record: r })}>{t.edit}</button>
                      <button type="button" className={smallButton} aria-label={`${t.remove}: ${r.name}`} onClick={() => setToDelete(r)}>{t.remove}</button>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {view.total === 0 && <p className="py-8 text-center text-sm text-slate-500">{t.noResults}</p>}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="text-slate-500">{t.resultsCount.replace('{count}', String(view.total))}</span>
          <nav aria-label={t.pageOf.replace('{page}', String(view.page)).replace('{total}', String(view.totalPages))} className="flex items-center gap-3">
            <button type="button" className={smallButton} disabled={view.page <= 1} onClick={() => setPage(view.page - 1)}>{t.prev}</button>
            <span aria-current="page">{t.pageOf.replace('{page}', String(view.page)).replace('{total}', String(view.totalPages))}</span>
            <button type="button" className={smallButton} disabled={view.page >= view.totalPages} onClick={() => setPage(view.page + 1)}>{t.next}</button>
          </nav>
        </div>
      </section>

      <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-start">
        <section className={panelClass} aria-labelledby="mg-details">
          <h2 id="mg-details" className="font-semibold">{t.detailsTitle}</h2>
          {selected ? (
            <dl className="mt-4 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
              {([
                [t.colId, String(selected.id)],
                [t.colName, selected.name],
                [t.owner, selected.owner],
                [t.colCategory, categoryLabel(t, selected.category)],
                [t.colStatus, statusLabel(t, selected.status)],
                [t.value, nf.format(selected.value)],
                [t.date, fmtDate(selected.date)],
              ] as const).map(([label, value]) => (
                <div key={label}>
                  <dt className="text-xs text-slate-500">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-3 text-sm text-slate-500">{t.selectHint}</p>
          )}
        </section>
        <Button
          variant="ghost"
          onClick={() => {
            dispatch({ type: 'reset', records: generateRecords() })
            setSelectedId(null)
            setMessage(t.msgReset)
          }}
        >
          <RotateCcw size={16} aria-hidden="true" />
          {t.resetData}
        </Button>
      </div>

      <Modal open={form !== null} title={form?.mode === 'edit' ? t.formEdit : t.formCreate} closeLabel={t.close} onClose={() => setForm(null)}>
        {form && (
          <RecordForm
            key={form.mode === 'edit' ? form.record.id : 'new'}
            initial={form.mode === 'edit' ? toInput(form.record) : EMPTY_INPUT}
            t={t}
            onSubmit={submit}
            onCancel={() => setForm(null)}
          />
        )}
      </Modal>

      <Modal open={toDelete !== null} title={t.confirmTitle} closeLabel={t.close} onClose={() => setToDelete(null)}>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t.confirmText.replace('{name}', toDelete?.name ?? '')}</p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={() => setToDelete(null)}>{t.cancel}</Button>
          <Button onClick={confirmDelete}>{t.remove}</Button>
        </div>
      </Modal>
    </div>
  )
}
