'use client'

import { useEffect, useState } from 'react'
import type { Project } from '@/types/content'
import { useInViewOnce } from '@/hooks/use-in-view-once'
import { cn } from '@/lib/cn'
import LaptopFrame from '@/components/visuals/laptop-frame'
import ScaledScreen from '@/components/visuals/scaled-screen'
import { projectScreens, SCREEN_SIZE } from '@/components/visuals/screens'

const CYCLE_MS = 3600

/** Interface highlights: numbered hotspots on the detail screen, synced with an annotation list. */
export default function CaseHotspots({ project }: { project: Project }) {
  const { hotspots } = project.identity
  const screens = projectScreens[project.slug]
  const [ref, inView] = useInViewOnce<HTMLDivElement>({ threshold: 0.35 })
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    if (!inView || touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => setActive((value) => (value + 1) % hotspots.length), CYCLE_MS)
    return () => window.clearTimeout(timer)
  }, [active, inView, touched, hotspots.length])

  if (!screens) return null
  const pick = (index: number) => {
    setActive(index)
    setTouched(true)
  }

  return (
    <section aria-labelledby="highlights-title" id="interface" data-chapter="Interface" className="cs-chapter bg-canvas section-padding">
      <div className="wrapper">
        <div className="max-w-[40rem]">
          <p className="cs-eyebrow cs-chapter-eyebrow">Interface Highlights</p>
          <h2 id="highlights-title" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em] text-navy">
            Details That Do the Work
          </h2>
          <p className="t-lead mt-5 text-slate">{project.visuals.detailCaption}</p>
        </div>

        <div ref={ref} className="mt-14 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <LaptopFrame>
              <div className="relative">
                <ScaledScreen {...SCREEN_SIZE.desktop} label={project.visuals.detail}>
                  <screens.Detail />
                </ScaledScreen>
                {hotspots.map((spot, index) => (
                  <button
                    key={spot.title}
                    type="button"
                    onMouseEnter={() => pick(index)}
                    onFocus={() => pick(index)}
                    onClick={() => pick(index)}
                    aria-label={`${index + 1}. ${spot.title}`}
                    aria-pressed={index === active}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  >
                    <span
                      className={cn(
                        'relative grid size-7 place-items-center rounded-full text-[0.75rem] font-bold ring-2 ring-white shadow-[0_6px_16px_-4px_rgb(0_0_0/0.5)] transition-[background-color,color,scale] duration-300 md:size-8',
                        index === active ? 'scale-110 bg-[var(--cs-accent)] text-white' : 'bg-white text-[var(--cs-accent)]',
                      )}
                    >
                      {index === active && <span aria-hidden className="cs-pulse absolute inset-0 rounded-full" />}
                      {index + 1}
                    </span>
                  </button>
                ))}
              </div>
            </LaptopFrame>
          </div>

          <ol className="space-y-2 lg:col-span-4">
            {hotspots.map((spot, index) => {
              const current = index === active
              return (
                <li key={spot.title}>
                  <button
                    type="button"
                    onMouseEnter={() => pick(index)}
                    onClick={() => pick(index)}
                    className={cn(
                      'w-full rounded-2xl px-5 py-4 text-left transition-[background-color,box-shadow] duration-400',
                      current
                        ? 'bg-surface shadow-[0_0_0_1px_rgb(22_34_56/0.06),0_18px_40px_-26px_rgb(22_34_56/0.35)]'
                        : 'hover:bg-stone/60',
                    )}
                  >
                    <span className="flex items-baseline gap-3">
                      <span
                        className={cn(
                          'text-[0.8125rem] font-bold tabular-nums transition-colors duration-300',
                          current ? 'text-[var(--cs-accent)]' : 'text-muted',
                        )}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span>
                        <span
                          className={cn(
                            'block text-[1.0625rem] font-bold transition-colors duration-300',
                            current ? 'text-navy' : 'text-navy/60',
                          )}
                        >
                          {spot.title}
                        </span>
                        <span
                          className={cn(
                            'grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]',
                            current ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                          )}
                        >
                          <span className="overflow-hidden">
                            <span className="block pt-1 text-[0.9375rem] leading-relaxed text-slate">{spot.body}</span>
                          </span>
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
