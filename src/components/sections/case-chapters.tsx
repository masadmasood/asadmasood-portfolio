'use client'

import { useEffect, useRef, useState } from 'react'
import { useScrollFrame } from '@/hooks/use-scroll-frame'
import { scrollToTarget } from '@/lib/smooth-scroll'
import { cn } from '@/lib/cn'

type Chapter = { id: string; label: string }

/**
 * Chapter rail for wide screens: lists the case study's chapters (read from `data-chapter` on each
 * section), highlights the one being read and jumps to any of them. It appears once the hero has
 * scrolled away and steps aside again at the end of the story.
 */
export default function CaseChapters() {
  const [chapters, setChapters] = useState<Chapter[]>([])
  const [active, setActive] = useState(0)
  const railRef = useRef<HTMLElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const elements = useRef<HTMLElement[]>([])

  useEffect(() => {
    const found = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'))
    elements.current = found
    setChapters(found.map((element) => ({ id: element.id, label: element.dataset.chapter ?? '' })))
  }, [])

  useScrollFrame(() => {
    const sections = elements.current
    const rail = railRef.current
    const first = sections[0]
    const last = sections[sections.length - 1]
    if (!rail || !first || !last) return
    const viewport = window.innerHeight
    const line = viewport * 0.45

    let current = 0
    sections.forEach((section, index) => {
      if (section.getBoundingClientRect().top <= line) current = index
    })
    setActive((previous) => (previous === current ? previous : current))

    // visible from the first chapter until the last one has mostly scrolled away
    const shown = first.getBoundingClientRect().top < viewport * 0.6 && last.getBoundingClientRect().bottom > viewport * 0.4
    rail.dataset.shown = String(shown)

    // progress through the whole story, written straight to the fill (no re-render per frame)
    const start = first.getBoundingClientRect().top + window.scrollY - line
    const end = last.getBoundingClientRect().bottom + window.scrollY - viewport
    const progress = Math.min(1, Math.max(0, (window.scrollY - start) / Math.max(1, end - start)))
    if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress.toFixed(3)})`
  }, [chapters.length])

  if (chapters.length === 0) return null

  return (
    <nav ref={railRef} aria-label="Case study chapters" data-shown="false" className="cs-rail">
      <span aria-hidden className="absolute bottom-4 left-[1.15rem] top-4 w-px bg-[rgb(128_132_145/0.35)]">
        <span ref={fillRef} className="block h-full w-px origin-top scale-y-0 bg-[var(--cs-accent)]" />
      </span>
      <ol className="relative space-y-1">
        {chapters.map((chapter, index) => (
          <li key={chapter.id}>
            <button
              type="button"
              onClick={() => scrollToTarget(chapter.id)}
              aria-current={index === active ? 'step' : undefined}
              className="group flex w-full items-center gap-3 rounded-lg py-1.5 pl-[0.8rem] pr-3 text-left"
            >
              <span
                aria-hidden
                className={cn(
                  'relative size-[0.45rem] shrink-0 rounded-full transition-[background-color,scale,box-shadow] duration-300',
                  index === active
                    ? 'scale-125 bg-[var(--cs-accent)] shadow-[0_0_0_4px_rgb(255_255_255),0_0_0_5px_var(--cs-accent)]'
                    : index < active
                      ? 'bg-[var(--cs-accent)]'
                      : 'bg-white ring-1 ring-[rgb(128_132_145/0.6)] group-hover:ring-[var(--cs-accent)]',
                )}
              />
              <span
                className={cn(
                  'cs-rail-label text-[0.75rem] font-semibold tracking-[0.02em] transition-colors duration-300',
                  index === active ? 'text-navy' : 'text-muted group-hover:text-navy',
                )}
              >
                <span className="mr-1.5 tabular-nums opacity-60">{String(index + 1).padStart(2, '0')}</span>
                {chapter.label}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  )
}
