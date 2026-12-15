interface ChipProps {
  label: string
  selected: boolean
  onClick: () => void
}

export function FilterChip({ label, selected, onClick }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
        selected
          ? 'border-transparent bg-linear-to-r from-cyan-400 to-violet-500 font-medium text-slate-950'
          : 'border-slate-300 text-slate-700 hover:border-cyan-500 hover:text-cyan-700 dark:border-white/15 dark:text-slate-300 dark:hover:border-cyan-400 dark:hover:text-cyan-300'
      }`}
    >
      {label}
    </button>
  )
}
