'use client'

import { useRef, type ReactNode } from 'react'
import { useScrollFrame } from '@/hooks/use-scroll-frame'

const clamp = (value: number) => Math.min(1, Math.max(0, value))

function setStyle(element: HTMLElement, property: 'top' | 'transform' | 'opacity' | 'backgroundColor', value: string) {
  if (element.style[property] !== value) element.style[property] = value
}

export default function ProjectSheets({ children }: { children: ReactNode }) {
  const sheetsRef = useRef<HTMLElement[]>([])

  useScrollFrame(() => {
    const viewport = window.innerHeight
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sheets = sheetsRef.current
    const pins = sheets.map((sheet) => Math.min(0, viewport - sheet.offsetHeight))
    const tops = sheets.map((sheet) => sheet.getBoundingClientRect().top)

    sheets.forEach((sheet, index) => {
      setStyle(sheet, 'top', `${pins[index] ?? 0}px`)
      const surface = sheet.firstElementChild
      const inner = sheet.querySelector<HTMLElement>('[data-sheet-inner]')
      if (!(surface instanceof HTMLElement) || !inner) return
      if (reduce) {
        setStyle(inner, 'transform', '')
        setStyle(inner, 'opacity', '')
        setStyle(surface, 'backgroundColor', '')
        return
      }
      const enter = index === 0 ? 1 : clamp((viewport - (tops[index] ?? 0)) / (viewport * 0.7))
      const nextTop = tops[index + 1]
      const covered = nextTop === undefined ? 0 : clamp((viewport - nextTop) / (viewport * 0.7))
      setStyle(inner, 'transform', `translate3d(0px, ${Math.round((1 - enter) * 56 - covered * 28)}px, 0px)`)
      setStyle(inner, 'opacity', ((0.45 + 0.55 * enter) * (1 - covered * 0.5)).toFixed(2))
      setStyle(surface, 'backgroundColor', index === 0 ? '' : `rgba(255, 255, 255, ${(0.9 + 0.1 * enter).toFixed(2)})`)
    })
  })

  return (
    <div
      ref={(element) => {
        sheetsRef.current = element ? Array.from(element.querySelectorAll<HTMLElement>(':scope > article')) : []
      }}
      className="mt-14 md:mt-16"
    >
      {children}
    </div>
  )
}
