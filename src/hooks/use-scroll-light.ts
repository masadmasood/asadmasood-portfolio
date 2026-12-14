'use client'

import { useEffect, useRef, type RefObject } from 'react'
import { useScrollFrame } from '@/hooks/use-scroll-frame'

export function useScrollLight(ref: RefObject<HTMLElement | null>, dim = 0.22): void {
  const words = useRef<HTMLElement[]>([])
  const reduce = useRef(false)
  const previous = useRef(-1)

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
    if (lit === previous.current) return
    const start = previous.current < 0 ? 0 : Math.floor(Math.min(previous.current, lit))
    const end = previous.current < 0 ? words.current.length : Math.ceil(Math.max(previous.current, lit))
    previous.current = lit
    for (let index = start; index < end; index++) {
      const word = words.current[index]
      if (!word) continue
      const value = (dim + (1 - dim) * Math.min(1, Math.max(0, lit - index))).toFixed(3)
      word.style.opacity = value
    }
  })
}
