'use client'

import type { CSSProperties, ReactNode } from 'react'
import { useInViewOnce } from '@/hooks/use-in-view-once'
import { cn } from '@/lib/cn'

type Props = {
  children: ReactNode
  delay?: number
  className?: string
  style?: CSSProperties
  variant?: 'fade' | 'mask' | 'soft'
}

export default function Reveal({ children, delay = 0, className, style, variant = 'fade' }: Props) {
  const [ref, shown] = useInViewOnce<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={cn('reveal', variant === 'mask' && 'reveal-mask', variant === 'soft' && 'reveal-soft', shown && 'is-visible', className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  )
}
