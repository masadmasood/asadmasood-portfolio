'use client'

import { useEffect, useRef, type RefObject } from 'react'
import { useScrollFrame } from '@/hooks/use-scroll-frame'

/**
 * Brightens the `[data-word]` children of `ref` one after another: it starts as the
 * element's top enters the viewport and reaches 100% the moment the whole element is
 * visible. Only opacity changes, so nothing shifts or shimmers.
 */
export function useScrollLight(ref: RefObject<HTMLElement | null>, dim = 0.22): void {
  const words = useRef<HTMLElement[]>([])
  const reduce = useRef(false)

  useEffect(() => {
    words.current = [...(ref.current?.querySelectorAll<HTMLElement>('[data-word]') ?? [])]
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }, [ref])

  useScrollFrame(() => {
    const element = ref.current
    if (!element || words.current.length === 0) return
    const rect = element.getBoundingClientRect()
    const progress = reduce.current ? 1 : Math.min(1, Math.max(0, (window.innerHeight - rect.top) / Math.max(rect.height, 1)))
    const lit = progress * words.current.length
    words.current.forEach((word, index) => {
      const value = (dim + (1 - dim) * Math.min(1, Math.max(0, lit - index))).toFixed(3)
      if (word.style.opacity !== value) word.style.opacity = value
    })
  })
}
