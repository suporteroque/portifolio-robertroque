import { useState } from 'react'
import { ScreenMock } from '@/components/projects/ScreenMock'
import { useI18n } from '@/hooks/useI18n'
import type { Screen } from '@/types/project'

/** Galeria de telas recriadas: uma tela grande e botões de seleção com a legenda de cada uma. */
export function ScreenGallery({ screens }: { screens: Screen[] }) {
  const { locale, t } = useI18n()
  const [index, setIndex] = useState(0)
  const current = screens[index]
  if (!current) return null

  return (
    <div>
      <figure>
        <ScreenMock key={current.id} screen={current} />
        <figcaption className="mt-3 text-sm text-slate-600 dark:text-slate-400">{current.caption[locale]}</figcaption>
      </figure>
      {screens.length > 1 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={t.detail.thumbnails}>
          {screens.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition ${
                  i === index
                    ? 'border-transparent bg-linear-to-r from-cyan-400 to-violet-500 font-medium text-slate-950'
                    : 'border-slate-300 text-slate-700 hover:border-cyan-500 dark:border-white/15 dark:text-slate-300 dark:hover:border-cyan-400'
                }`}
              >
                {s.caption[locale]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
