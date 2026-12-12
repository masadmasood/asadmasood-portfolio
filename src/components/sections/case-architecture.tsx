'use client'

import { Fragment, useEffect, useState } from 'react'
import type { Project } from '@/types/content'
import { useInViewOnce } from '@/hooks/use-in-view-once'
import { cn } from '@/lib/cn'

const CYCLE_MS = 2600

/** Interactive system diagram: layers light up in sequence with data flowing between them; hover or tap to pin one. */
export default function CaseArchitecture({ project }: { project: Project }) {
  const { layers, architecture } = project.caseStudy
  const [ref, inView] = useInViewOnce<HTMLDivElement>({ threshold: 0.3 })
  const [active, setActive] = useState(0)
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    if (!inView || pinned || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => setActive((value) => (value + 1) % layers.length), CYCLE_MS)
    return () => window.clearTimeout(timer)
  }, [active, inView, pinned, layers.length])

  return (
    <section aria-labelledby="architecture-title" id="architecture" data-chapter="Architecture" className="cs-chapter bg-[var(--cs-tint)] section-padding">
      <div className="wrapper">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="cs-eyebrow cs-chapter-eyebrow">Under the Hood</p>
            <h2
              id="architecture-title"
              className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em] text-navy"
            >
              System Architecture
            </h2>
          </div>
          <p className="t-lead text-slate lg:col-span-6">{architecture}</p>
        </div>

        <div
          ref={ref}
          onMouseLeave={() => setPinned(false)}
          className="mt-14 grid gap-3 lg:grid-cols-[1fr_4.5rem_1fr_4.5rem_1fr] lg:items-stretch lg:gap-0"
        >
          {layers.map((layer, index) => {
            const isActive = index === active
            return (
              <Fragment key={layer.name}>
                <button
                  type="button"
                  onMouseEnter={() => {
                    setActive(index)
                    setPinned(true)
                  }}
                  onFocus={() => {
                    setActive(index)
                    setPinned(true)
                  }}
                  onClick={() => {
                    setActive(index)
                    setPinned(true)
                  }}
                  aria-pressed={isActive}
                  className={cn(
                    'relative overflow-hidden rounded-[1.5rem] p-7 text-left transition-[background-color,color,box-shadow,translate] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]',
                    isActive
                      ? '-translate-y-1 bg-[var(--cs-accent)] text-white shadow-[0_30px_60px_-30px_var(--cs-accent)]'
                      : 'bg-white text-navy shadow-[0_0_0_1px_rgb(22_34_56/0.06)]',
                  )}
                >
                  <span
                    className={cn(
                      'text-[0.75rem] font-bold uppercase tracking-[0.14em] transition-colors duration-500',
                      isActive ? 'text-white/65' : 'text-muted',
                    )}
                  >
                    Layer {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-2 block text-2xl font-bold tracking-[-0.02em]">{layer.name}</span>
                  {/* what this layer is responsible for, so the diagram reads on its own */}
                  <span
                    className={cn(
                      'mt-3 block text-[0.9375rem] leading-relaxed transition-colors duration-500',
                      isActive ? 'text-white/80' : 'text-slate',
                    )}
                  >
                    {layer.role}
                  </span>
                  <span className="mt-6 flex flex-wrap gap-2">
                    {layer.items.map((item, itemIndex) => (
                      <span
                        key={item}
                        className={cn(
                          'rounded-full px-3.5 py-1.5 text-[0.875rem] font-medium transition-[background-color,color,translate,opacity] duration-500',
                          isActive ? 'bg-white/15 text-white' : 'bg-[var(--cs-tint)] text-navy/80',
                        )}
                        style={{ transitionDelay: isActive ? `${itemIndex * 70}ms` : '0ms' }}
                      >
                        {item}
                      </span>
                    ))}
                  </span>
                </button>
                {index < layers.length - 1 && (
                  <span aria-hidden className="relative mx-auto flex h-10 w-px items-center justify-center lg:h-auto lg:w-full">
                    <span className="absolute inset-0 m-auto h-full w-px bg-[var(--cs-accent)]/20 lg:h-px lg:w-full" />
                    <span
                      className={cn(
                        'cs-packet absolute size-2 rounded-full bg-[var(--cs-accent)]',
                        (index === active || index + 1 === active) && 'cs-packet-hot',
                      )}
                    />
                    <span
                      className={cn(
                        'cs-packet cs-packet-late absolute size-2 rounded-full bg-[var(--cs-accent)]',
                        (index === active || index + 1 === active) && 'cs-packet-hot',
                      )}
                    />
                  </span>
                )}
              </Fragment>
            )
          })}
        </div>
      </div>
    </section>
  )
}
