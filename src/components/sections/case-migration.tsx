'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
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
    <section aria-labelledby="migration-title" className="relative overflow-hidden bg-[var(--cs-deep)] py-24 text-white md:py-32">
      <div aria-hidden className="cs-grid-bg absolute inset-0 opacity-[0.06]" />
      <div className="shell relative">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="cs-eyebrow text-white/60">Before &amp; After</p>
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

        <div ref={tracksRef} className={cn('mt-20', tracksInView && 'is-tracking')}>
          <div className="grid grid-cols-[minmax(7.5rem,10rem)_1fr] gap-x-6 text-[0.75rem] font-bold uppercase tracking-[0.12em] text-white/50">
            <span>Module</span>
            <span className="grid grid-cols-5 gap-1.5">
              {steps.map((step) => (
                <span key={step.title} title={step.detail}>
                  {step.title}
                </span>
              ))}
            </span>
          </div>
          <ul className="mt-4 space-y-3">
            {story.modules.map((module, moduleIndex) => (
              <li key={module} className="grid grid-cols-[minmax(7.5rem,10rem)_1fr] items-center gap-x-6">
                <span className="text-[0.9375rem] font-semibold text-white/90">{module}</span>
                <span className="grid grid-cols-5 gap-1.5">
                  {steps.map((step, stepIndex) => (
                    <span key={step.title} className="h-2 overflow-hidden rounded-full bg-white/10">
                      <span
                        className="cs-seg block h-full origin-left rounded-full bg-[var(--cs-soft)]"
                        style={
                          { '--seg-delay': `${moduleIndex * 220 + stepIndex * 160}ms`, opacity: 0.55 + stepIndex * 0.1 } as CSSProperties
                        }
                      />
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[0.875rem] text-white/60">
            Every module followed the same five steps, one ticket at a time, so live operations never paused.
          </p>
        </div>
      </div>
    </section>
  )
}
