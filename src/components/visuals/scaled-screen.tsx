'use client'

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Props = {
  /** Design size of the interface in CSS pixels; it is scaled to fit the frame's width. */
  width: number
  height: number
  label: string
  children: ReactNode
  className?: string
}

/**
 * Renders an interface at its native design size and scales it to the available width, so
 * the illustrative screens stay pixel-consistent inside any device frame and breakpoint.
 * The content is decorative: it is announced once through `label` and never focusable.
 */
export default function ScaledScreen({ width, height, label, children, className }: Props) {
  const outerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)

  useLayoutEffect(() => {
    const outer = outerRef.current
    if (!outer) return
    const update = () => setScale(outer.clientWidth / width)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(outer)
    return () => observer.disconnect()
  }, [width])

  return (
    <div
      ref={outerRef}
      role="img"
      aria-label={label}
      className={cn('relative w-full overflow-hidden', className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div
        aria-hidden
        inert
        className="absolute left-0 top-0 origin-top-left select-none"
        style={{ width, height, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}
      >
        {children}
      </div>
    </div>
  )
}
