import { useState } from 'react'
import { ProjectImage } from '@/components/projects/ProjectImage'
import { useI18n } from '@/hooks/useI18n'
import type { GalleryImage } from '@/types/project'

export function Gallery({ images }: { images: GalleryImage[] }) {
  const { locale, t } = useI18n()
  const [index, setIndex] = useState(0)
  const current = images[index]
  if (!current) return null

  return (
    <div>
      <figure className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
        <ProjectImage key={current.src} src={current.src} alt={current.alt[locale]} eager />
        <figcaption className="border-t border-slate-200 bg-white/70 px-4 py-2.5 text-sm text-slate-600 dark:border-white/10 dark:bg-white/3 dark:text-slate-400">
          {current.caption[locale]}
        </figcaption>
      </figure>
      <ul className="mt-4 grid grid-cols-3 gap-3">
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              aria-pressed={i === index}
              aria-label={`${t.detail.thumbnails}: ${img.caption[locale]}`}
              onClick={() => setIndex(i)}
              className={`block w-full overflow-hidden rounded-xl border-2 transition ${
                i === index ? 'border-cyan-400' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <ProjectImage src={img.src} alt="" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
