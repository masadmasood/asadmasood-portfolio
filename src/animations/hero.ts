import { useRef } from 'react'
import { useScrollFrame } from '@/hooks/use-scroll-frame'

export function useHeroScroll() {
  const ref = useRef<HTMLElement>(null)
  useScrollFrame(() => {
    const hero = ref.current
    if (!hero) return
    const progress = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight))
    const value = (progress * progress * (3 - 2 * progress)).toFixed(4)
    if (hero.style.getPropertyValue('--exit') !== value) hero.style.setProperty('--exit', value)
  })
  return ref
}
