'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { Check, ChevronsLeftRight } from 'lucide-react'
import type { Project } from '@/types/content'
import { useInViewOnce } from '@/hooks/use-in-view-once'
import { cn } from '@/lib/cn'
import ScaledScreen from '@/components/visuals/scaled-screen'
import { SCREEN_SIZE } from '@/components/visuals/screens'
import WorkerConnectDesktop from '@/components/visuals/screens/worker-connect-desktop'
import WorkerConnectLegacy from '@/components/visuals/screens/worker-connect-legacy'

/** Worker Connect story: drag between the legacy Java page and its React rebuild, then see every module's path. */
export default function CaseMigration({ project }: { project: Project }) {
  const { story } = project.identity
  const steps = project.caseStudy.flow.steps
  const [ref, inView] = useInViewOnce<HTMLDivElement>({ threshold: 0.3 })
  const [tracksRef, tracksInView] = useInViewOnce<HTMLDivElement>({ threshold: 0.2 })
  const [position, setPosition] = useState(88)
  const [dragging, setDragging] = useState(false)

  // a one-time hint: the divider eases from the edge to the middle when the slider comes into view
  useEffect(() => {
    if (inView) setPosition(52)
  }, [inView])

  if (story.mode !== 'migration') return null

  return (
    <section
      aria-labelledby="migration-title"
      id="story"
      data-chapter="Migration"
      className="cs-chapter relative overflow-hidden bg-[var(--cs-deep)] py-24 text-white md:py-32"
    >
      <div aria-hidden className="cs-grid-bg absolute inset-0 opacity-[0.06]" />
      <div className="wrapper relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="cs-eyebrow cs-chapter-eyebrow text-white/60">Before &amp; After</p>
            <h2 id="migration-title" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em]">
              {story.title}
            </h2>
          </div>
          <p className="t-lead text-white/70 lg:col-span-5">{story.lead}</p>
        </div>

        <div
          ref={ref}
          className="relative mt-12 overflow-hidden rounded-[1.25rem] shadow-[0_0_0_1px_rgb(255_255_255/0.12),0_40px_90px_-40px_rgb(0_0_0/0.7)]"
        >
          <ScaledScreen {...SCREEN_SIZE.desktop} label="Illustrative rebuilt Worker Connect portal">
            <WorkerConnectDesktop />
          </ScaledScreen>
          <div
            aria-hidden
            className={cn('absolute inset-0', !dragging && 'transition-[clip-path] duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)]')}
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <ScaledScreen {...SCREEN_SIZE.desktop} label="">
              <WorkerConnectLegacy />
            </ScaledScreen>
          </div>
          <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1.5 text-[0.75rem] font-semibold text-white backdrop-blur">
            {story.legacyLabel}
          </span>
          <span className="absolute right-4 top-4 rounded-full bg-[var(--cs-soft)] px-3 py-1.5 text-[0.75rem] font-semibold text-white">
            {story.modernLabel}
          </span>
          <span
            aria-hidden
            className={cn(
              'pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-white',
              !dragging && 'transition-[left] duration-[1400ms] ease-[cubic-bezier(0.65,0,0.35,1)]',
            )}
            style={{ left: `${position}%` }}
          >
            <span className="absolute left-1/2 top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-[var(--cs-accent)] shadow-[0_10px_30px_-8px_rgb(0_0_0/0.6)]">
              <ChevronsLeftRight size={22} strokeWidth={2.2} />
            </span>
          </span>
          {/* the whole image is the slider: native range input for drag, touch and keyboard */}
          <input
            type="range"
            min={0}
            max={100}
            value={position}
            aria-label="Compare the legacy page with the React rebuild"
            onChange={(event) => setPosition(Number(event.target.value))}
            onPointerDown={() => setDragging(true)}
            onPointerUp={() => setDragging(false)}
            onBlur={() => setDragging(false)}
            className="cs-compare-input absolute inset-0 size-full cursor-ew-resize opacity-0"
          />
        </div>

        {/* migration board: every module passes the same five steps; checks fill in a wave on view */}
        <div ref={tracksRef} className={cn('mt-20 md:mt-24', tracksInView && 'is-tracking')}>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <h3 className="text-[clamp(1.375rem,2.2vw,1.75rem)] font-bold tracking-[-0.02em]">{story.boardTitle}</h3>
            <p className="max-w-[30rem] text-[0.9375rem] leading-relaxed text-white/65">{story.boardNote}</p>
          </div>
          {/* phones show numbered columns, so the legend names each step */}
          <p className="mt-6 text-[0.8125rem] leading-relaxed text-white/60 md:hidden">
            {steps.map((step, index) => `${String(index + 1).padStart(2, '0')} ${step.title}`).join('  ·  ')}
          </p>
          <div className="-mx-4 mt-6 overflow-x-auto px-4 pb-2 [scrollbar-width:thin] md:mt-8">
            <table className="w-full border-separate border-spacing-0 text-left md:min-w-[46rem]">
              <thead>
                <tr className="align-bottom">
                  <th
                    scope="col"
                    className="w-[8.5rem] pb-5 pr-4 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-white/45 md:w-[11rem]"
                  >
                    Module
                  </th>
                  {steps.map((step, index) => (
                    <th key={step.title} scope="col" className="pb-5 pr-2 align-bottom font-normal md:pr-4">
                      <span className="block text-[0.75rem] font-bold tabular-nums text-[var(--cs-soft)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="mt-1 hidden text-[0.9375rem] font-semibold text-white md:block">{step.title}</span>
                      <span className="mt-1 hidden text-[0.8125rem] leading-snug text-white/55 lg:block">{step.detail}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {story.modules.map((module, row) => (
                  <tr key={module} className="group/row">
                    <th
                      scope="row"
                      className="border-t border-white/10 py-3.5 pr-3 text-[0.875rem] font-semibold leading-snug text-white/80 md:pr-4 md:text-[0.9375rem] transition-colors duration-300 group-hover/row:text-white"
                    >
                      {module}
                    </th>
                    {steps.map((step, column) => {
                      const delay = { '--seg-delay': `${row * 170 + column * 130}ms` } as CSSProperties
                      const last = column === steps.length - 1
                      return (
                        <td
                          key={step.title}
                          className="border-t border-white/10 py-3.5 transition-colors duration-300 group-hover/row:bg-white/[0.03]"
                        >
                          <span className="relative flex items-center">
                            <span
                              className="cs-node relative z-10 grid size-6 shrink-0 place-items-center rounded-full border"
                              style={delay}
                            >
                              <Check size={13} strokeWidth={3} aria-hidden className="text-[var(--cs-deep)]" />
                            </span>
                            {last ? (
                              <span
                                className="cs-live ml-2.5 hidden rounded-full md:inline bg-[var(--cs-soft)]/20 px-2.5 py-0.5 text-[0.75rem] font-bold text-white"
                                style={delay}
                              >
                                Live
                              </span>
                            ) : (
                              <span className="mx-2 hidden h-px flex-1 overflow-hidden bg-white/10 md:block">
                                <span className="cs-seg block h-full origin-left bg-[var(--cs-soft)]" style={delay} />
                              </span>
                            )}
                          </span>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
