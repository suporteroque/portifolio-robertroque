import { TrendingDown, TrendingUp } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Button } from '@/components/ui/Button'
import { generateSales, LINES, type LineId } from '@/demos/dashboard/data'
import {
  PERIODS,
  byLine,
  computeKpis,
  hasPreviousPeriod,
  monthlySeries,
  selectRecords,
  sortRecords,
  variation,
  type DashboardFilters,
  type SortDir,
  type SortKey,
} from '@/demos/dashboard/logic'
import { dashboardStrings } from '@/demos/dashboard/strings'
import { panelClass, smallButton, tdClass, thClass } from '@/demos/shared/styles'
import { Field, SelectInput } from '@/components/ui/Form'
import { KpiCard } from '@/demos/shared/ui'
import { useI18n } from '@/hooks/useI18n'

const ALL_SALES = generateSales()
const PAGE_SIZE = 8
const COLORS: Record<LineId, string> = { a: '#22d3ee', b: '#8b5cf6', c: '#fbbf24', d: '#34d399' }
const tooltipStyle = { backgroundColor: '#0f172a', border: '1px solid #1f2a44', borderRadius: 8, color: '#e2e8f0' }
const axisTick = { fill: '#94a3b8', fontSize: 12 }

export default function DashboardDemo() {
  const { locale } = useI18n()
  const t = dashboardStrings[locale]
  const bcp = locale === 'pt' ? 'pt-BR' : 'en-US'
  const nf = useMemo(() => new Intl.NumberFormat(bcp, { maximumFractionDigits: 0 }), [bcp])
  const compact = useMemo(() => new Intl.NumberFormat(bcp, { notation: 'compact' }), [bcp])
  const pct = useMemo(() => new Intl.NumberFormat(bcp, { style: 'percent', maximumFractionDigits: 1 }), [bcp])
  const lineName = (l: LineId) => t.lineName.replace('{x}', l.toUpperCase())

  const [filters, setFilters] = useState<DashboardFilters>({ period: 12, line: 'all' })
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({ key: 'date', dir: 'desc' })
  const [page, setPage] = useState(1)

  const records = useMemo(() => selectRecords(ALL_SALES, filters), [filters])
  const kpis = useMemo(() => computeKpis(records), [records])
  const previous = useMemo(
    () => (hasPreviousPeriod(filters.period) ? computeKpis(selectRecords(ALL_SALES, filters, 1)) : null),
    [filters],
  )
  const monthly = useMemo(
    () =>
      monthlySeries(records, filters.period).map((m) => ({
        ...m,
        label: new Date(2025, m.month - 1, 1).toLocaleDateString(bcp, { month: 'short' }),
      })),
    [records, filters.period, bcp],
  )
  const lines = useMemo(() => byLine(records), [records])
  const sorted = useMemo(() => sortRecords(records, sort.key, sort.dir), [records, sort])
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageRows = sorted.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const update = (patch: Partial<DashboardFilters>) => {
    setFilters((f) => ({ ...f, ...patch }))
    setPage(1)
  }
  const toggleLine = (line: LineId) => update({ line: filters.line === line ? 'all' : line })

  const trend = (current: number, base: number | null) => {
    const v = variation(current, base)
    if (v === null) return <span>{t.noPrevious}</span>
    const Icon = v >= 0 ? TrendingUp : TrendingDown
    return (
      <span className={`flex items-center gap-1 ${v >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
        <Icon size={14} aria-hidden="true" />
        {v >= 0 ? '+' : ''}{pct.format(v)} {t.vsPrevious}
      </span>
    )
  }

  const sortButton = (key: SortKey, label: string) => {
    const active = sort.key === key
    const dirText = active ? (sort.dir === 'asc' ? t.sortAsc : t.sortDesc) : ''
    return (
      <button
        type="button"
        className="inline-flex items-center gap-1 uppercase hover:text-cyan-600 dark:hover:text-cyan-300"
        aria-label={`${t.sortBy.replace('{col}', label)}${dirText ? ` (${dirText})` : ''}`}
        onClick={() => {
          setSort((s) => ({ key, dir: s.key === key && s.dir === 'desc' ? 'asc' : 'desc' }))
          setPage(1)
        }}
      >
        {label}
        <span aria-hidden="true">{active ? (sort.dir === 'asc' ? '↑' : '↓') : ''}</span>
      </button>
    )
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-8 sm:px-6">
      <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-400">{t.intro}</p>

      <div className="flex flex-wrap items-end gap-4">
        <div role="group" aria-labelledby="db-period" className="flex flex-col gap-1.5">
          <span id="db-period" className="text-sm font-medium">{t.period}</span>
          <div className="flex gap-2">
            {PERIODS.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={filters.period === p}
                onClick={() => update({ period: p })}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                  filters.period === p
                    ? 'border-transparent bg-linear-to-r from-cyan-400 to-violet-500 font-medium text-slate-950'
                    : 'border-slate-300 hover:border-cyan-500 dark:border-white/15'
                }`}
              >
                {t.periodOption.replace('{n}', String(p))}
              </button>
            ))}
          </div>
        </div>
        <div className="w-44">
          <Field label={t.line} htmlFor="db-line">
            <SelectInput id="db-line" value={filters.line} onChange={(e) => update({ line: e.target.value as DashboardFilters['line'] })}>
              <option value="all">{t.allF}</option>
              {LINES.map((l) => <option key={l} value={l}>{lineName(l)}</option>)}
            </SelectInput>
          </Field>
        </div>
        <Button variant="ghost" onClick={() => update({ period: 12, line: 'all' })}>{t.clearFilters}</Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label={t.kpiTotal} value={nf.format(kpis.total)} trend={trend(kpis.total, previous?.total ?? null)} />
        <KpiCard label={t.kpiCount} value={nf.format(kpis.count)} trend={trend(kpis.count, previous?.count ?? null)} />
        <KpiCard label={t.kpiAverage} value={nf.format(kpis.average)} trend={trend(kpis.average, previous?.average ?? null)} />
        <KpiCard
          label={t.kpiTop}
          value={kpis.top ? lineName(kpis.top.line) : '—'}
          hint={kpis.top ? t.kpiTopHint.replace('{pct}', pct.format(kpis.top.share)) : undefined}
        />
      </div>
      <p className="-mt-3 text-xs text-slate-500">{t.unitsNote}</p>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className={`${panelClass} lg:col-span-2`} aria-labelledby="db-evolution">
          <h2 id="db-evolution" className="mb-3 font-semibold">{t.evolutionTitle}</h2>
          <div role="img" aria-label={t.evolutionSummary} className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthly} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="evo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#94a3b8" strokeOpacity={0.15} vertical={false} />
                <XAxis dataKey="label" tick={axisTick} tickLine={false} axisLine={false} />
                <YAxis tick={axisTick} tickLine={false} axisLine={false} tickFormatter={(v: number) => compact.format(v)} width={44} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => nf.format(Number(v))} />
                <Area type="monotone" dataKey="total" stroke="#22d3ee" strokeWidth={2} fill="url(#evo)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className={panelClass} aria-labelledby="db-share">
          <h2 id="db-share" className="mb-3 font-semibold">{t.shareTitle}</h2>
          <div role="img" aria-label={t.shareSummary} className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={lines.map((l) => ({ name: lineName(l.line), value: l.total, line: l.line }))} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="85%" paddingAngle={2} stroke="none">
                  {lines.map((l) => <Cell key={l.line} fill={COLORS[l.line]} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} formatter={(v) => nf.format(Number(v))} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <section className={panelClass} aria-labelledby="db-bylines">
        <h2 id="db-bylines" className="font-semibold">{t.byLineTitle}</h2>
        <p className="mt-1 mb-3 text-xs text-slate-500">{t.byLineHint}</p>
        <div role="img" aria-label={t.byLineSummary} className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={lines.map((l) => ({ name: lineName(l.line), total: l.total }))} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#94a3b8" strokeOpacity={0.15} vertical={false} />
              <XAxis dataKey="name" tick={axisTick} tickLine={false} axisLine={false} />
              <YAxis tick={axisTick} tickLine={false} axisLine={false} tickFormatter={(v: number) => compact.format(v)} width={44} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(148,163,184,0.1)' }} formatter={(v) => nf.format(Number(v))} />
              <Bar dataKey="total" radius={[6, 6, 0, 0]} cursor="pointer" onClick={(_, index) => toggleLine(lines[index].line)}>
                {lines.map((l) => <Cell key={l.line} fill={COLORS[l.line]} fillOpacity={filters.line === 'all' || filters.line === l.line ? 1 : 0.35} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <ul className="mt-3 flex flex-wrap gap-2">
          {lines.map((l) => (
            <li key={l.line}>
              <button
                type="button"
                aria-pressed={filters.line === l.line}
                onClick={() => toggleLine(l.line)}
                className={`flex items-center gap-2 rounded-full border px-3 py-1 text-sm transition ${filters.line === l.line ? 'border-cyan-500' : 'border-slate-300 dark:border-white/15'}`}
              >
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: COLORS[l.line] }} />
                {lineName(l.line)} · {pct.format(l.share)}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className={panelClass} aria-labelledby="db-detail">
        <h2 id="db-detail" className="mb-3 font-semibold">{t.detailTitle}</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-120 border-collapse">
            <caption className="sr-only">{t.detailCaption}</caption>
            <thead className="border-b border-slate-200 dark:border-white/10">
              <tr>
                <th scope="col" className={thClass}>{t.colId}</th>
                <th scope="col" className={thClass} aria-sort={sort.key === 'date' ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>{sortButton('date', t.colDate)}</th>
                <th scope="col" className={thClass}>{t.colLine}</th>
                <th scope="col" className={thClass}>{t.colUnits}</th>
                <th scope="col" className={thClass} aria-sort={sort.key === 'value' ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>{sortButton('value', t.colValue)}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-white/10">
              {pageRows.map((r) => (
                <tr key={r.id}>
                  <td className={`${tdClass} font-mono text-xs`}>{r.id}</td>
                  <td className={tdClass}>{new Date(`${r.date}T00:00:00`).toLocaleDateString(bcp)}</td>
                  <td className={tdClass}>{lineName(r.line)}</td>
                  <td className={tdClass}>{r.units}</td>
                  <td className={tdClass}>{nf.format(r.value)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {sorted.length === 0 && <p className="py-8 text-center text-sm text-slate-500">{t.empty}</p>}
        </div>
        <nav aria-label={t.detailTitle} className="mt-4 flex items-center justify-end gap-3 text-sm">
          <button type="button" className={smallButton} disabled={currentPage <= 1} onClick={() => setPage(currentPage - 1)}>{t.prev}</button>
          <span aria-current="page">{t.pageOf.replace('{page}', String(currentPage)).replace('{total}', String(totalPages))}</span>
          <button type="button" className={smallButton} disabled={currentPage >= totalPages} onClick={() => setPage(currentPage + 1)}>{t.next}</button>
        </nav>
      </section>
    </div>
  )
}
