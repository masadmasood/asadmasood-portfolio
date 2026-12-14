import { useLayoutEffect, useRef } from 'react'
import { useScrollFrame } from '@/hooks/use-scroll-frame'
import { requestScrollFrame } from '@/lib/scroll-ticker'

function ease(value: number) {
  const t = Math.max(0, Math.min(value, 1))
  return t * t * (3 - 2 * t)
}

// Measure sticky offsets on resize only. All geometry reads precede the paint writes.
export function useProjectSheets() {
  const root = useRef<HTMLDivElement>(null)
  const sheets = useRef<HTMLElement[]>([])
  useLayoutEffect(() => {
    if (!root.current) return
    const items = Array.from(root.current.querySelectorAll<HTMLElement>(':scope > article'))
    sheets.current = items
    const measure = () => {
      const pins = items.map((item) => Math.min(0, innerHeight - item.offsetHeight))
      items.forEach((item, i) => {
        item.style.top = `${pins[i]}px`
      })
      requestScrollFrame()
    }
    const observer = new ResizeObserver(measure)
    items.forEach((item) => observer.observe(item))
    window.addEventListener('resize', measure)
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  useScrollFrame(() => {
    const items = sheets.current
    if (!items.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tops = items.map((item) => item.getBoundingClientRect().top)
    const progress = tops.map((top) => ease((innerHeight - top) / (innerHeight * 0.78)))
    items.forEach((item, i) => {
      const enter = progress[i] ?? 0
      const cover = progress[i + 1] ?? 0
      const value = (1 - enter + cover).toFixed(4)
      if (item.style.getPropertyValue('--recede') === value) return
      item.style.setProperty('--recede', value)
      item.style.setProperty('--lift', `${(1 - enter) * 54 - cover * 38}px`)
    })
  })
  return root
}
