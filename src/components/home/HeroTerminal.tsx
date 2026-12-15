/** Ilustração decorativa (não interativa) com trecho genérico de código. */
export function HeroTerminal() {
  return (
    <div
      aria-hidden="true"
      className="animate-fade-up w-full max-w-md rounded-2xl border border-slate-200 bg-slate-900 shadow-2xl shadow-cyan-500/10 dark:border-white/10 dark:bg-slate-900/80"
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-rose-400/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
        <span className="ml-3 font-mono text-xs text-slate-400">pipeline.py</span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-slate-300">
        <code>
          <span className="text-violet-400">def</span> <span className="text-cyan-300">run</span>(df):{'\n'}
          {'    '}df = <span className="text-cyan-300">validate</span>(df){'\n'}
          {'    '}df = <span className="text-cyan-300">transform</span>(df){'\n'}
          {'    '}
          <span className="text-violet-400">return</span> <span className="text-cyan-300">report</span>(df){'\n'}
          {'\n'}
          <span className="text-slate-400"># extract → validate → transform → report</span>
        </code>
      </pre>
    </div>
  )
}
