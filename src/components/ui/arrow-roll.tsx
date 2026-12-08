import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

export type ArrowDirection = 'up-right' | 'down' | 'left' | 'right'

const EASE = 'transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]'

// For each direction: the icon, where the visible copy leaves to, and where the incoming copy waits.
const ARROWS: Record<ArrowDirection, { icon: LucideIcon; out: string; wait: string }> = {
  'up-right': {
    icon: ArrowUpRight,
    out: 'group-hover:translate-x-full group-hover:-translate-y-full',
    wait: '-translate-x-full translate-y-full',
  },
  down: { icon: ArrowDown, out: 'group-hover:translate-y-full', wait: '-translate-y-full' },
  right: { icon: ArrowRight, out: 'group-hover:translate-x-full', wait: '-translate-x-full' },
  left: { icon: ArrowLeft, out: 'group-hover:-translate-x-full', wait: 'translate-x-full' },
}

type Props = {
  direction?: ArrowDirection
  size?: number
  strokeWidth?: number
  className?: string
}

/**
 * Arrow that rolls like the label text: on hover it slides out in its own direction while a
 * fresh copy slides in from the opposite side. The parent needs the `group` class.
 */
export default function ArrowRoll({ direction = 'up-right', size = 16, strokeWidth = 2, className }: Props) {
  const { icon: Icon, out, wait } = ARROWS[direction]
  return (
    <span aria-hidden className={cn('relative inline-block shrink-0 overflow-hidden', className)} style={{ width: size, height: size }}>
      <Icon size={size} strokeWidth={strokeWidth} className={cn('absolute inset-0', EASE, out)} />
      <Icon
        size={size}
        strokeWidth={strokeWidth}
        className={cn('absolute inset-0', EASE, wait, 'group-hover:translate-x-0 group-hover:translate-y-0')}
      />
    </span>
  )
}
