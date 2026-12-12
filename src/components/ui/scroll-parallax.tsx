'use client'

import { useRef, type ReactNode } from 'react'
import { useScrollFrame } from '@/hooks/use-scroll-frame'
import { cn } from '@/lib/cn'

type Props = { children: ReactNode; className?: string; /** px of travel per px scrolled past the viewport centre */ speed?: number }

/** Moves its content slightly against the scroll for depth; whole pixels keep text crisp. */
export default function ScrollParallax({ children, className, speed = 0.12 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useScrollFrame(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = element.getBoundingClientRect()
    const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed
    element.style.transform = `translate3d(0, ${Math.round(offset)}px, 0)`
  })
  return (
    <div ref={ref} className={cn('will-change-transform', className)}>
      {children}
    </div>
  )
}
