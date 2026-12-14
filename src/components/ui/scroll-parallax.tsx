'use client'

import { useRef, type ReactNode } from 'react'
import { useScrollFrame } from '@/hooks/use-scroll-frame'
import { cn } from '@/lib/cn'

type Props = { children: ReactNode; className?: string; speed?: number }

/** Measure an untransformed wrapper so the previous frame never feeds back into the offset. */
export default function ScrollParallax({ children, className, speed = 0.12 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  useScrollFrame(() => {
    const element = ref.current
    const inner = innerRef.current
    if (!element || !inner || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = element.getBoundingClientRect()
    if (rect.bottom < -100 || rect.top > window.innerHeight + 100) return
    const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * speed
    inner.style.transform = `translate3d(0, ${offset}px, 0)`
  })
  return (
    <div ref={ref}>
      <div ref={innerRef} className={cn('will-change-transform', className)}>
        {children}
      </div>
    </div>
  )
}
