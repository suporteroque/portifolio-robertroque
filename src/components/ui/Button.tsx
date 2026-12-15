import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { buttonClasses, type ButtonSize, type ButtonVariant } from '@/components/ui/buttonStyles'

interface StyleProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

export function Button({
  variant,
  size,
  className,
  children,
  type = 'button',
  ...rest
}: StyleProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}

type LinkProps = StyleProps & { 'aria-label'?: string } & (
    | { to: string; href?: never }
    | { href: string; to?: never }
  )

/** Link estilizado como botão: rota interna (`to`) ou URL externa (`href`, nova aba). */
export function ButtonLink({ variant, size, className, children, to, href, ...rest }: LinkProps) {
  const classes = buttonClasses(variant, size, className)
  if (to !== undefined) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  const external = /^https?:\/\//.test(href)
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}
