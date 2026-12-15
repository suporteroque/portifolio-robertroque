import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import { useI18n } from '@/hooks/useI18n'

interface ProjectImageProps {
  src: string
  alt: string
  className?: string
  eager?: boolean
}

/** Imagem com proporção fixa (evita salto de layout) e fallback em caso de erro de carregamento. */
export function ProjectImage({ src, alt, className = '', eager = false }: ProjectImageProps) {
  const { t } = useI18n()
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${t.detail.imageUnavailable}: ${alt}`}
        className={`grid aspect-8/5 place-items-center bg-slate-200 text-slate-500 dark:bg-slate-800 ${className}`}
      >
        <ImageOff size={28} aria-hidden="true" />
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      width={800}
      height={500}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`aspect-8/5 w-full object-cover ${className}`}
    />
  )
}
