import Link from 'next/link'
import { cn } from '@/lib/cn'
import ArrowRoll, { type ArrowDirection } from './arrow-roll'
import RollLabel from './roll-label'

export type ButtonVariant = 'primary' | 'outline' | 'light' | 'outline-light'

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
  /** Opens in a new tab with safe `rel` attributes. */
  external?: boolean
  className?: string
  tabIndex?: number
}

/**
 * Pill button that navigates. Internal routes use Next.js `Link`; in-page anchors,
 * `mailto:` and external URLs render a plain anchor. The label and arrow roll on hover.
 */
export default function ButtonLink({
  href,
  children,
  variant = 'primary',
  arrow = 'up-right',
  external = false,
  className,
  tabIndex,
}: Props) {
  const classes = cn(VARIANT_CLASS[variant], 'group', className)
  const content = (
    <>
      <RollLabel>{children}</RollLabel>
      {arrow && <ArrowRoll direction={arrow} size={arrow === 'down' ? 18 : 17} strokeWidth={variant === 'outline' ? 1.85 : 2} />}
    </>
  )

  if (href.startsWith('/') && !external) {
    return (
      <Link href={href} className={classes} tabIndex={tabIndex}>
        {content}
      </Link>
    )
  }
  return (
    <a href={href} className={classes} tabIndex={tabIndex} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
      {content}
    </a>
  )
}
