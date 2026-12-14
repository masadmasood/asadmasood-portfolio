import Link from 'next/link'
import type { MouseEventHandler } from 'react'
import { cn } from '@/lib/cn'
import ArrowRoll, { type ArrowDirection } from './arrow-roll'
import RollLabel from './roll-label'

type ButtonVariant = 'primary' | 'outline' | 'light' | 'outline-light'

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'btn-primary',
  outline: 'btn-outline',
  light: 'btn-light',
  'outline-light': 'btn-outline-light',
}

type Props = {
  href: string
  children: string
  variant?: ButtonVariant
  arrow?: ArrowDirection | false
  external?: boolean
  reloadDocument?: boolean
  className?: string
  tabIndex?: number
  onClick?: MouseEventHandler<HTMLAnchorElement>
}

export default function ButtonLink({
  href,
  children,
  variant = 'primary',
  arrow = 'up-right',
  external = false,
  reloadDocument = false,
  className,
  tabIndex,
  onClick,
}: Props) {
  const classes = cn(VARIANT_CLASS[variant], 'group', arrow === 'left' && 'flex-row-reverse', className)
  const content = (
    <>
      <RollLabel>{children}</RollLabel>
      {arrow && <ArrowRoll direction={arrow} size={arrow === 'down' ? 18 : 17} strokeWidth={variant === 'outline' ? 1.85 : 2} />}
    </>
  )

  if (href.startsWith('/') && !external && !reloadDocument) {
    return (
      <Link href={href} prefetch={false} className={classes} tabIndex={tabIndex} onClick={onClick}>
        {content}
      </Link>
    )
  }
  return (
    <a href={href} className={classes} tabIndex={tabIndex} onClick={onClick} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {content}
    </a>
  )
}
