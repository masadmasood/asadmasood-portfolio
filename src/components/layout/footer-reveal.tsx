'use client'

import { useRef, type ReactNode } from 'react'
import { useScrollFrame } from '@/hooks/use-scroll-frame'

export default function FooterReveal({ children }: { children: ReactNode }) {
  const innerRef = useRef<HTMLDivElement>(null)
  const lastReveal = useRef(-1)

  useScrollFrame(() => {
    const inner = innerRef.current
    const footer = inner?.closest('footer')
    const main = document.getElementById('main')
    if (!inner || !footer || !main || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const reveal =
      Math.round(Math.min(1, Math.max(0, (window.innerHeight - main.getBoundingClientRect().bottom) / footer.offsetHeight)) * 1000) / 1000
    if (reveal === lastReveal.current) return
    lastReveal.current = reveal
    inner.style.transform = `translate3d(0, ${Math.round((1 - reveal) * 70)}px, 0)`
    inner.style.opacity = (0.35 + reveal * 0.65).toFixed(3)
  })

  return <div ref={innerRef} className="wrapper relative pt-20 will-change-transform md:pt-28">{children}</div>
}
