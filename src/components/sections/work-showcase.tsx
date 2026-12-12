'use client'

import { useRef } from 'react'
import { projects } from '@/data/projects'
import { sectionCopy } from '@/data/sections'
import { useScrollFrame } from '@/hooks/use-scroll-frame'
import SectionHeading from '@/components/ui/section-heading'
import ProjectScene from './project-scene'

const copy = sectionCopy.work
const clamp = (value: number) => Math.min(1, Math.max(0, value))

/** Writes a style property only when its value actually changes. */
function setStyle(element: HTMLElement, property: 'top' | 'transform' | 'opacity' | 'backgroundColor', value: string) {
  if (element.style[property] !== value) element.style[property] = value
}

/**
 * Projects on full-width sheets that pin while scrolling; each next project slides up and
 * stacks over the previous one, which settles back slightly.
 */
export default function WorkShowcase() {
  const sheetRefs = useRef<Array<HTMLElement | null>>([])

  useScrollFrame(() => {
    const viewport = window.innerHeight
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sheets = sheetRefs.current
    // 1) read everything first (one layout pass) ...
    const pins = sheets.map((sheet) => (sheet ? Math.min(0, viewport - sheet.offsetHeight) : 0))
    const tops = sheets.map((sheet) => (sheet ? sheet.getBoundingClientRect().top : 0))
    // 2) ... then write
    sheets.forEach((sheet, index) => {
      if (!sheet) return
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
      // 0 → 1 while this sheet rises into view; complete once its top is 30% down the screen
      const enter = index === 0 ? 1 : clamp((viewport - (tops[index] ?? 0)) / (viewport * 0.7))
      // 0 → 1 while the next sheet rises over this one, on the same scale
      const nextTop = tops[index + 1]
      const covered = nextTop === undefined ? 0 : clamp((viewport - nextTop) / (viewport * 0.7))
      // whole-pixel translate + opacity only (no scaling) keeps text perfectly crisp
      setStyle(inner, 'transform', `translate3d(0px, ${Math.round((1 - enter) * 56 - covered * 28)}px, 0px)`)
      setStyle(inner, 'opacity', ((0.45 + 0.55 * enter) * (1 - covered * 0.5)).toFixed(2))
      // the arriving sheet is near-solid from the start and settles into pure white
      setStyle(surface, 'backgroundColor', index === 0 ? '' : `rgba(255, 255, 255, ${(0.9 + 0.1 * enter).toFixed(2)})`)
    })
  })

  return (
    <section id="work" aria-labelledby="work-title" className="glass-clear relative z-10 bg-surface pt-24 md:pt-32">
      <SectionHeading
        className="shell"
        eyebrow={copy.eyebrow}
        title={copy.title}
        titleId="work-title"
        lead={copy.lead}
        titleClassName="max-w-[18ch]"
        leadClassName="max-w-[38rem]"
      />

      <div className="mt-14 md:mt-16">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            id={project.slug}
            aria-label={project.name}
            ref={(element) => {
              sheetRefs.current[index] = element
            }}
            className="sticky top-0"
            style={{ zIndex: index + 1 }}
          >
            <div
              className={`glass-sheet relative flex min-h-screen items-center overflow-hidden bg-surface ${
                index > 0 ? 'shadow-[0_-40px_80px_-40px_rgb(22_34_56/0.3)]' : ''
              }`}
            >
              <div data-sheet-inner className="w-full pb-16 pt-24 lg:pb-24 lg:pt-28">
                <ProjectScene project={project} imageLeft={index % 2 === 1} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
