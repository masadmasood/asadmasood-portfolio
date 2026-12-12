'use client'

import { useEffect, useRef, useState } from 'react'
import { whenIntroReleased } from '@/lib/brand-intro'

type Options = {
  /** Fraction of the element that must be visible (default: as soon as it peeks in). */
  threshold?: number
  rootMargin?: string
}

/** Returns a ref and `true` once that element has entered the viewport (after the brand intro releases the page). */
export function useInViewOnce<T extends Element>({ threshold = 0, rootMargin = '0px 0px -4% 0px' }: Options = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    let observer: IntersectionObserver | undefined
    const stopWaiting = whenIntroReleased(() => {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            setInView(true)
            observer?.disconnect()
          }
        },
        { threshold, rootMargin },
      )
      observer.observe(element)
    })
    return () => {
      stopWaiting()
      observer?.disconnect()
    }
  }, [threshold, rootMargin])

  return [ref, inView] as const
}
