import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { useI18n } from '@/hooks/useI18n'

export function CopyEmailButton({ email }: { email: string }) {
  const { t } = useI18n()
  const { status, copy } = useCopyToClipboard()
  const message = status === 'copied' ? t.contact.copied : status === 'error' ? t.contact.copyFailed : ''
  return (
    <>
      <Button variant="secondary" onClick={() => void copy(email)}>
        {status === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
        {t.contact.copyEmail}
      </Button>
      <span role="status" aria-live="polite" className="text-sm text-cyan-700 empty:hidden dark:text-cyan-300">
        {message}
      </span>
    </>
  )
}
