import type { ReactNode } from 'react'
import { useI18n } from '@/hooks/useI18n'
import type { Screen, Tone } from '@/types/project'

const toneText: Record<Tone, string> = {
  muted: 'text-slate-400',
  ok: 'text-emerald-300',
  warn: 'text-amber-300',
  err: 'text-rose-300',
  info: 'text-cyan-300',
}
const toneBadge: Record<Tone, string> = {
  muted: 'bg-slate-500/20 text-slate-300',
  ok: 'bg-emerald-500/20 text-emerald-300',
  warn: 'bg-amber-500/20 text-amber-300',
  err: 'bg-rose-500/20 text-rose-300',
  info: 'bg-cyan-500/20 text-cyan-300',
}

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b1220] shadow-xl shadow-black/20">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#111a2e] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-2 truncate font-mono text-[11px] text-slate-400">{title}</span>
      </div>
      {children}
    </div>
  )
}

/**
 * Tela ilustrativa recriada com dados 100% sintéticos (não é captura de sistema real).
 * É decorativa para tecnologias assistivas: o conteúdo é descrito por `alt`.
 */
export function ScreenMock({ screen, compact = false }: { screen: Screen; compact?: boolean }) {
  const { locale } = useI18n()
  const text = compact ? 'text-[10px] leading-4' : 'text-xs leading-5'
  const pad = compact ? 'p-2.5' : 'p-4'
  let body: ReactNode = null

  if (screen.kind === 'terminal') {
    const mainframe = screen.style === 'mainframe'
    body = (
      <div className={`${pad} ${text} h-full overflow-hidden font-mono ${mainframe ? 'bg-black' : 'bg-[#070c18]'}`}>
        {screen.lines.map((l, i) => (
          <p key={i} className={`whitespace-pre ${mainframe ? 'text-emerald-400' : toneText[l.tone ?? 'muted']}`}>
            {l.text || ' '}
          </p>
        ))}
      </div>
    )
  } else if (screen.kind === 'table') {
    const cols = screen.columns[locale]
    body = (
      <div className={`${pad} ${text} overflow-hidden`}>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {cols.map((c) => (
                <th key={c} className="border-b border-white/10 px-2 py-1 text-left font-mono font-medium text-slate-400 uppercase">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {screen.rows.map((row, r) => (
              <tr key={r} className="border-b border-white/5">
                {row.map((cell, c) => {
                  const tone = screen.statusColumn?.index === c ? screen.statusColumn.tones[cell] : undefined
                  return (
                    <td key={c} className="px-2 py-1 text-slate-200">
                      {tone ? <span className={`rounded-full px-2 py-0.5 ${toneBadge[tone]}`}>{cell}</span> : cell}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  } else if (screen.kind === 'dashboard') {
    const max = Math.max(1, ...screen.bars)
    body = (
      <div className={`${pad} space-y-3`}>
        <div className="grid grid-cols-3 gap-2">
          {screen.kpis.map((k) => (
            <div key={k.value + k.label.pt} className="rounded-lg border border-white/10 bg-white/3 p-2">
              <p className={`${compact ? 'text-[9px]' : 'text-[11px]'} text-slate-400`}>{k.label[locale]}</p>
              <p className={`${compact ? 'text-sm' : 'text-lg'} font-semibold text-slate-100`}>{k.value}</p>
            </div>
          ))}
        </div>
        <div className="rounded-lg border border-white/10 bg-white/3 p-2">
          <p className={`${compact ? 'text-[9px]' : 'text-[11px]'} mb-2 text-slate-400`}>{screen.barsLabel[locale]}</p>
          <div className={`flex items-end gap-1.5 ${compact ? 'h-14' : 'h-24'}`}>
            {screen.bars.map((b, i) => (
              <span key={i} className="flex-1 rounded-t bg-linear-to-t from-violet-500 to-cyan-400" style={{ height: `${(b / max) * 100}%` }} />
            ))}
          </div>
        </div>
      </div>
    )
  } else {
    body = (
      <ol className={`${pad} ${text} space-y-2`}>
        {screen.steps.map((s, i) => (
          <li key={i} className="flex items-center gap-2 text-slate-200">
            <span
              className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-medium ${
                s.state === 'done'
                  ? 'bg-emerald-500 text-white'
                  : s.state === 'active'
                    ? 'bg-linear-to-br from-cyan-400 to-violet-500 text-slate-950'
                    : 'bg-white/10 text-slate-400'
              }`}
            >
              {s.state === 'done' ? '✓' : i + 1}
            </span>
            <span className={s.state === 'pending' ? 'text-slate-400' : ''}>{s.label[locale]}</span>
          </li>
        ))}
      </ol>
    )
  }

  return (
    <div role="img" aria-label={screen.alt[locale]} className="select-none">
      <Frame title={screen.windowTitle[locale]}>
        <div aria-hidden="true" className={compact ? 'h-40 overflow-hidden' : 'min-h-64'}>
          {body}
        </div>
      </Frame>
    </div>
  )
}
