'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { scrollToTarget, startSmoothScroll } from '@/lib/smooth-scroll'

export default function SmoothScrollProvider() {
  const pathname = usePathname()
  const firstRender = useRef(true)

  useEffect(() => startSmoothScroll(), [])

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const frame = requestAnimationFrame(() => {
      const hash = window.location.hash.slice(1)
      scrollToTarget(hash || 0, { immediate: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname])

  return null
}
