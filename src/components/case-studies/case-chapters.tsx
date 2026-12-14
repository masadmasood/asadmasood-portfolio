'use client'

import { useEffect, useRef, useState } from 'react'
import {
  BookOpen,
  ListChecks,
  PanelTop,
  Users,
  ChartBar,
  CircleCheck,
  Layers,
  ChartNoAxesCombined,
  Route,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { useScrollFrame } from '@/hooks/use-scroll-frame'
import { scrollToTarget } from '@/lib/smooth-scroll'
import { cn } from '@/lib/cn'

const icons: Record<string, LucideIcon> = {
  introduction: PanelTop,
  overview: BookOpen,
  report: ChartBar,
  roles: Users,
  parity: ListChecks,
  story: Route,
  architecture: Layers,
  delivery: Wrench,
  performance: ChartNoAxesCombined,
  outcome: CircleCheck,
}

/** Each connector spans precisely one chapter, independent of its height on the page. */
export default function CaseChapters() {
  const [chapters, setChapters] = useState<HTMLElement[]>([])
  const [active, setActive] = useState(0)
  const railRef = useRef<HTMLElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    setChapters(Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]')))
  }, [])

  useScrollFrame(() => {
    const rail = railRef.current
    if (!rail || !rail.offsetWidth) return
    const bounds = chapters.map((element) => element.getBoundingClientRect())
    const first = bounds[0]
    const last = bounds[bounds.length - 1]
    if (!first || !last) return
    const center = Math.min(window.innerHeight * 0.36, 320)
    const shown = first.top < -100 && last.bottom > Math.min(last.height / 2, center * 0.8)
    if (rail.dataset.shown !== String(shown)) rail.dataset.shown = String(shown)
    if (!shown) return

    let current = 0
    bounds.forEach((rect, index) => {
      if (rect.top <= center) current = index
    })
    setActive(current)
    const here = bounds[current]!
    const next = bounds[current + 1]
    const fraction = next ? Math.max(0, (center - here.top) / Math.max(1, next.top - here.top)) : 0
    const progress = (current + fraction) / Math.max(1, chapters.length - 1)
    if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress.toFixed(4)})`
  }, [chapters])

  if (!chapters.length) return null

  return (
    <nav ref={railRef} aria-label="Case study chapters" data-shown="false" className="cs-rail">
      <div className="relative">
        <span aria-hidden className="absolute inset-y-5 left-5 w-0.5 -translate-x-1/2 bg-slate/25">
          <span ref={fillRef} className="block size-full origin-top bg-[var(--cs-accent)]" />
        </span>
        <ol className="relative">
          {chapters.map((chapter, index) => {
            const Icon = icons[chapter.id] ?? BookOpen
            const label = chapter.dataset.chapter
            return (
              <li key={chapter.id}>
                <button
                  type="button"
                  onClick={() => scrollToTarget(window.scrollY + chapter.getBoundingClientRect().top - 72)}
                  aria-label={label}
                  aria-current={index === active ? 'step' : undefined}
                  className="group flex h-10 w-full items-center rounded-lg text-left"
                >
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center">
                    <span
                      className={cn(
                        'grid size-6 place-items-center rounded-full border-[var(--cs-accent)] transition-[scale,background-color,color] duration-300',
                        index === active ? 'bg-[var(--cs-accent)] text-white' : 'scale-[0.36] border-[3px] group-hover:scale-50',
                        index < active ? 'bg-[var(--cs-accent)]' : index > active && 'bg-white',
                      )}
                    >
                      {index === active && <Icon size={14} />}
                    </span>
                  </span>
                  <span className="cs-rail-label">
                    <span
                      className={cn(
                        'flex items-center gap-2 pr-4 text-sm font-semibold group-hover:text-navy',
                        index === active ? 'text-navy' : 'text-slate',
                      )}
                    >
                      <span className="text-xs tabular-nums text-muted">{String(index + 1).padStart(2, '0')}</span>
                      {label}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
