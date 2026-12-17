import { Expand } from 'lucide-react'
import { useState } from 'react'
import { ScreenMock } from '@/components/projects/ScreenMock'
import { useI18n } from '@/hooks/useI18n'
import type { ProjectCapture, Screen } from '@/types/project'

function CaptureView({ capture }: { capture: ProjectCapture }) {
  const { locale, t } = useI18n()
  const [failed, setFailed] = useState(false)

  if (failed) return <p role="alert">{t.detail.imageUnavailable}: {capture.alt[locale]}</p>

  return (
    <a
      href={capture.src}
      target="_blank"
      rel="noopener noreferrer"
      className="group block overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-slate-950"
    >
      <img
        src={capture.src}
        alt={capture.alt[locale]}
        onError={() => setFailed(true)}
        className="mx-auto max-h-[70vh] w-full bg-white object-contain"
      />
      <span className="flex items-center justify-center gap-2 px-3 py-3 text-sm font-medium text-cyan-800 group-hover:underline dark:text-cyan-300">
        <Expand size={16} aria-hidden="true" />
        {t.detail.expand}
      </span>
    </a>
  )
}

export function ScreenGallery({ screens, captures = [] }: { screens: Screen[]; captures?: ProjectCapture[] }) {
  const { locale, t } = useI18n()
  const [showCaptures, setShowCaptures] = useState(captures.length > 0)
  const [index, setIndex] = useState(0)
  const items = showCaptures ? captures : screens
  const current = items[index]
  if (!current) return null

  return (
    <div>
      {captures.length > 0 && (
        <div className="mb-5 flex flex-wrap gap-4 border-b border-slate-200 dark:border-white/10">
          {[t.detail.captures, t.detail.illustrations].map((label, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={showCaptures === (i === 0)}
              onClick={() => {
                setShowCaptures(i === 0)
                setIndex(0)
              }}
              className="border-b-2 border-transparent pb-3 text-sm font-semibold aria-pressed:border-cyan-500 aria-pressed:text-cyan-700 dark:aria-pressed:text-cyan-300"
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {items.length > 1 && (
        <ul className={showCaptures ? 'mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4' : 'mb-4 flex flex-wrap gap-2'} aria-label={t.detail.thumbnails}>
          {items.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`h-full border border-slate-300 text-sm transition hover:border-cyan-500 aria-pressed:border-cyan-600 aria-pressed:bg-cyan-500/10 dark:border-white/15 dark:aria-pressed:border-cyan-300 ${
                  'src' in s ? 'w-full overflow-hidden rounded-xl' : 'rounded-full px-3.5 py-1.5'
                }`}
              >
                {'src' in s ? (
                  <>
                    <img src={s.src} alt="" className="aspect-[2/1] w-full bg-white object-contain" />
                    <span className="block px-1 py-2">{s.caption[locale]}</span>
                  </>
                ) : s.caption[locale]}
              </button>
            </li>
          ))}
        </ul>
      )}
      <figure>
        {'src' in current
          ? <CaptureView key={current.id} capture={current} />
          : <ScreenMock key={current.id} screen={current} />}
        <figcaption aria-live="polite" className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          {current.caption[locale]}
        </figcaption>
      </figure>
    </div>
  )
}
