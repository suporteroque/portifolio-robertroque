import { FaWhatsapp } from 'react-icons/fa6'
import { useLocation } from 'react-router-dom'
import { siteConfig } from '@/config/site.config'
import { useI18n } from '@/hooks/useI18n'
import { resolveContactChannels } from '@/utils/contact'

/** Botão flutuante: só é renderizado com número válido e não aparece nas demonstrações. */
export function WhatsAppFloat() {
  const { pathname } = useLocation()
  const { locale, t } = useI18n()
  const whatsapp = resolveContactChannels(siteConfig.contact, locale).whatsapp

  if (!whatsapp || pathname.startsWith('/demo')) return null

  return (
    <aside aria-label={t.footer.contactLabel} className="group fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6 pb-[env(safe-area-inset-bottom)]">
      <span
        id="whatsapp-tooltip"
        role="tooltip"
        className="pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 rounded-lg bg-slate-900 px-3 py-1.5 text-sm whitespace-nowrap text-white opacity-0 shadow-lg transition group-focus-within:opacity-100 group-hover:opacity-100 dark:bg-slate-800"
      >
        {t.whatsapp.tooltip}
      </span>
      <a
        href={whatsapp.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsapp.aria}
        aria-describedby="whatsapp-tooltip"
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg shadow-emerald-900/30 transition duration-200 hover:scale-105 active:scale-95"
      >
        <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-full bg-[#25D366] animate-wa-ring" />
        <FaWhatsapp size={30} aria-hidden="true" />
      </a>
    </aside>
  )
}
