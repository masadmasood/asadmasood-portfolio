'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { scrollToTarget, startSmoothScroll } from '@/lib/smooth-scroll'

/**
 * Starts Lenis smooth scrolling for the app and keeps scroll position correct across
 * client-side route changes: a `#section` hash scrolls to that section, otherwise to the top.
 */
export default function SmoothScrollProvider() {
  const pathname = usePathname()
  const firstRender = useRef(true)

  useEffect(() => startSmoothScroll(), [])

  useEffect(() => {
    // the browser already handles the initial load (including refresh and hash links)
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    // wait for the new route to paint before measuring where to scroll
    const frame = requestAnimationFrame(() => {
      const hash = window.location.hash.slice(1)
      scrollToTarget(hash || 0, { immediate: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname])

  return null
}
