import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, type LucideIcon } from 'lucide-react'

type Props = {
  icon?: LucideIcon
  size?: number
  strokeWidth?: number
  className?: string
}

const EASE = 'transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]'

// For each arrow: where the visible copy leaves to, and where the incoming copy waits.
const MOTION = new Map<LucideIcon, { out: string; wait: string }>([
  [ArrowUpRight, { out: 'group-hover:translate-x-full group-hover:-translate-y-full', wait: '-translate-x-full translate-y-full' }],
  [ArrowDown, { out: 'group-hover:translate-y-full', wait: '-translate-y-full' }],
  [ArrowRight, { out: 'group-hover:translate-x-full', wait: '-translate-x-full' }],
  [ArrowLeft, { out: 'group-hover:-translate-x-full', wait: 'translate-x-full' }],
])

/**
 * Arrow that rolls like the label text: on hover it slides out in its own direction while a
 * fresh copy slides in from the opposite side. The parent needs the `group` class.
 */
export default function ArrowRoll({ icon: Icon = ArrowUpRight, size = 16, strokeWidth = 2, className = '' }: Props) {
  const motion = MOTION.get(Icon) ?? MOTION.get(ArrowUpRight)!
  return (
    <span aria-hidden className={`relative inline-block shrink-0 overflow-hidden ${className}`} style={{ width: size, height: size }}>
      <Icon size={size} strokeWidth={strokeWidth} className={`absolute inset-0 ${EASE} ${motion.out}`} />
      <Icon
        size={size}
        strokeWidth={strokeWidth}
        className={`absolute inset-0 ${EASE} ${motion.wait} group-hover:translate-x-0 group-hover:translate-y-0`}
      />
    </span>
  )
}
