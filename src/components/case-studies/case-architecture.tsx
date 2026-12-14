'use client'

import { useEffect, useState } from 'react'
import { Database, Monitor, Server } from 'lucide-react'
import type { CaseStory } from '@/types/content'
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'
import { useInView } from '@/hooks/use-in-view'
import { cn } from '@/lib/cn'

const branches = ['M0 54 H52 C82 54 70 18 100 18 H160', 'M0 54 H160', 'M0 54 H52 C82 54 70 90 100 90 H160']

/** The spine joins the three layers; each branch terminates at one technology. */
export default function CaseArchitecture({
  layers,
  architecture,
}: Pick<Extract<CaseStory, { mode: 'journey' }>, 'layers' | 'architecture'>) {
  const [ref, visible] = useInView<HTMLOListElement>()
  const calm = usePrefersReducedMotion()
  const [active, setActive] = useState(0)
  const [pinned, setPinned] = useState<number | null>(null)
  const [preview, setPreview] = useState<number | null>(null)
  const selected = preview ?? pinned ?? active

  useEffect(() => {
    if (!visible || calm || pinned !== null || preview !== null) return
    const timer = window.setInterval(() => setActive((value) => (value + 1) % layers.length), 3000)
    return () => window.clearInterval(timer)
  }, [visible, calm, pinned, preview, layers.length])

  return (
    <section
      aria-labelledby="architecture-title"
      id="architecture"
      data-chapter="Architecture"
      className="cs-chapter relative isolate bg-[var(--cs-tint)] cs-section"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--cs-soft)_0.8px,transparent_0.8px)] bg-size-[22px_22px] opacity-15"
      />
      <div className="wrapper">
        <p className="cs-eyebrow cs-chapter-eyebrow">System architecture</p>
        <h2 id="architecture-title" className="section-title mt-5 max-w-[23ch]">
          {architecture}
        </h2>
        <ol ref={ref} className="mt-5 text-[var(--cs-accent)] md:mt-8" onMouseLeave={() => setPreview(null)}>
          {layers.map((layer, index) => {
            const Icon = index === 0 ? Monitor : index === 1 ? Server : Database
            const lit = selected === index
            return (
              <li
                key={layer.name}
                className="relative grid grid-cols-[3rem_minmax(0,1fr)] items-start gap-y-4 py-6 last:pb-0 md:grid-cols-[1fr_4.5rem_1fr] md:items-center md:py-6"
                onMouseEnter={() => setPreview(index)}
              >
                <div className="col-start-2 row-start-1 pl-4 md:col-start-1 md:pl-0 md:pr-9 md:text-right">
                  <h3 className="text-2xl font-bold tracking-tight text-navy">{layer.name}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate md:ml-auto md:max-w-[26rem]">{layer.role}</p>
                </div>
                <div className="relative col-start-1 row-start-1 flex justify-center self-stretch md:col-start-2 md:items-center">
                  {index > 0 && <span aria-hidden className="absolute -top-6 bottom-full w-px bg-current/30 md:bottom-1/2" />}
                  {index < layers.length - 1 && (
                    <span aria-hidden className="absolute -bottom-4 top-6 w-px overflow-hidden bg-current/30 md:-bottom-6 md:top-1/2">
                      {visible && lit && !calm && <span className="cs-flow-down block size-full bg-current" />}
                    </span>
                  )}
                  {index === layers.length - 1 && <span aria-hidden className="absolute -bottom-4 top-0 w-px bg-current/30 md:hidden" />}
                  <button
                    type="button"
                    aria-label={layer.name}
                    aria-pressed={pinned === index}
                    onClick={() => {
                      setPreview(null)
                      setActive(index)
                      setPinned(pinned === index ? null : index)
                    }}
                    className={cn(
                      'relative grid size-12 place-items-center rounded-full border-2 transition-[background-color,color,box-shadow] duration-500 md:size-[4.5rem]',
                      lit
                        ? 'border-[var(--cs-accent)] bg-[var(--cs-accent)] text-white shadow-[0_0_0_8px_var(--cs-tint),0_0_0_9px_var(--cs-soft)]'
                        : 'border-current bg-white',
                    )}
                  >
                    <Icon className="size-5 md:size-7" strokeWidth={1.7} aria-hidden />
                  </button>
                </div>
                <div className="relative col-start-2 grid grid-cols-[20%_1fr] items-center md:col-start-3 md:row-start-1 md:grid-cols-[32%_1fr] lg:grid-cols-[42%_1fr]">
                  <span aria-hidden className="absolute -left-6 top-1/2 h-px w-6 bg-current/30 md:hidden" />
                  <span
                    aria-hidden
                    className={cn(
                      'absolute -left-6 top-0 w-px bg-current/30 md:hidden',
                      index === layers.length - 1 ? 'bottom-1/2' : '-bottom-6',
                    )}
                  />
                  <svg
                    aria-hidden
                    viewBox="0 0 160 108"
                    preserveAspectRatio="none"
                    fill="none"
                    stroke="currentColor"
                    className="h-full min-h-0 w-full overflow-visible [contain:size]"
                  >
                    {branches.map((path) => (
                      <g key={path}>
                        <path d={path} opacity={lit ? 0.55 : 0.24} vectorEffect="non-scaling-stroke" />
                        {lit && visible && !calm && (
                          <path
                            className="cs-flow-branch"
                            pathLength={1}
                            vectorEffect="non-scaling-stroke"
                            d={path}
                            strokeWidth={2.5}
                            strokeLinecap="round"
                          />
                        )}
                      </g>
                    ))}
                  </svg>
                  <ul className="grid auto-rows-fr">
                    {layer.items.map((item) => (
                      <li key={item} className="relative flex min-h-9 items-center pl-4 text-sm font-semibold text-navy lg:text-base">
                        <span
                          aria-hidden
                          className={cn(
                            'absolute -left-1 size-2 rounded-full border border-[var(--cs-accent)] transition-colors duration-500',
                            lit ? 'bg-[var(--cs-accent)]' : 'bg-white',
                          )}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
