'use client'

import { useEffect, useRef, useState } from 'react'

/** Unlike a one-time reveal, recurring animations should stop when scrolled away. */
export function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  return [ref, visible] as const
}
