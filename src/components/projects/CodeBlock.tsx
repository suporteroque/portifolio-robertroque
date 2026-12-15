import { Check, Copy } from 'lucide-react'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { useI18n } from '@/hooks/useI18n'

interface CodeBlockProps {
  title: string
  language: string
  code: string
}

export function CodeBlock({ title, language, code }: CodeBlockProps) {
  const { t } = useI18n()
  const { status, copy } = useCopyToClipboard()
  const message = status === 'copied' ? t.detail.copied : status === 'error' ? t.detail.copyFailed : ''

  return (
    <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 dark:border-white/10 dark:bg-slate-900/80">
      <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
        <span className="font-mono text-xs text-slate-300">
          {title} <span className="text-slate-400">· {language}</span>
        </span>
        <button
          type="button"
          onClick={() => void copy(code)}
          className="flex items-center gap-1.5 rounded-lg border border-white/15 px-2.5 py-1 text-xs text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
        >
          {status === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {t.detail.copyCode}
        </button>
      </figcaption>
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-6 text-slate-200" tabIndex={0} role="region" aria-label={title}>
        <code>{code}</code>
      </pre>
      <p role="status" aria-live="polite" className="px-4 pb-3 text-xs text-cyan-300 empty:hidden">
        {message}
      </p>
    </figure>
  )
}
