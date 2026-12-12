'use client'

import { useEffect, useState } from 'react'
import type { Project } from '@/types/content'
import { useInViewOnce } from '@/hooks/use-in-view-once'
import { cn } from '@/lib/cn'
import PhoneFrame from '@/components/visuals/phone-frame'
import ScaledScreen from '@/components/visuals/scaled-screen'
import { SCREEN_SIZE } from '@/components/visuals/screens'
import VccsJourneyScreen from '@/components/visuals/screens/vccs-journey-screen'

const STEP_MS = 4200

/**
 * VCCS story: five moments of one student's journey. Steps advance on their own once in view; picking
 * a step takes over. The phone shows what the student sees at that moment.
 */
export default function CaseJourney({ project }: { project: Project }) {
  const { story } = project.identity
  const steps = project.caseStudy.flow.steps
  const [ref, inView] = useInViewOnce<HTMLDivElement>({ threshold: 0.35 })
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!inView || !auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setTimeout(() => setActive((value) => (value + 1) % steps.length), STEP_MS)
    return () => window.clearTimeout(timer)
  }, [active, auto, inView, steps.length])

  return (
    <section aria-labelledby="journey-title" id="story" data-chapter="Journey" className="cs-chapter relative overflow-hidden bg-[var(--cs-deep)] py-24 text-white md:py-32">
      <div aria-hidden className="cs-grid-bg absolute inset-0 opacity-[0.07]" />
      <div ref={ref} className="wrapper relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="cs-eyebrow cs-chapter-eyebrow text-white/60">The Journey</p>
          <h2 id="journey-title" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em]">
            {story.title}
          </h2>
          <p className="t-lead mt-5 max-w-[34rem] text-white/70">{story.lead}</p>
          <ol className="mt-10 space-y-1.5">
            {steps.map((step, index) => {
              const current = index === active
              return (
                <li key={step.title}>
                  <button
                    type="button"
                    onClick={() => {
                      setActive(index)
                      setAuto(false)
                    }}
                    aria-current={current ? 'step' : undefined}
                    className={cn(
                      'group relative w-full overflow-hidden rounded-2xl px-5 py-4 text-left transition-[background-color] duration-500',
                      current ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]',
                    )}
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={cn(
                          'text-[0.8125rem] font-bold tabular-nums transition-colors duration-300',
                          current ? 'text-white' : 'text-white/40',
                        )}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1">
                        <span
                          className={cn(
                            'block text-xl font-bold tracking-[-0.02em] transition-colors duration-300',
                            current ? 'text-white' : 'text-white/55 group-hover:text-white/80',
                          )}
                        >
                          {step.title}
                        </span>
                        <span
                          className={cn(
                            'grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]',
                            current ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                          )}
                        >
                          <span className="overflow-hidden">
                            <span className="block pt-1.5 text-[0.9375rem] leading-relaxed text-white/70">{step.detail}</span>
                          </span>
                        </span>
                      </span>
                    </span>
                    {/* progress while this step plays on its own */}
                    <span aria-hidden className="absolute inset-x-5 bottom-0 h-px bg-white/10">
                      {current && (
                        <span
                          key={`${active}-${auto}`}
                          className={cn('block h-full origin-left bg-white/70', auto && inView ? 'cs-step-progress' : 'scale-x-100')}
                          style={{ animationDuration: `${STEP_MS}ms` }}
                        />
                      )}
                    </span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>

        <div className="relative lg:col-span-5 lg:col-start-8">
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 size-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(148_163_184/0.22),transparent)]"
          />
          <div className="relative mx-auto w-[min(78%,20rem)]">
            <PhoneFrame>
              <ScaledScreen {...SCREEN_SIZE.mobile} label={`Illustrative VCCS phone screen: ${steps[active]?.title ?? ''}`}>
                <div key={active} className="cs-screen-swap h-full">
                  <VccsJourneyScreen step={active} />
                </div>
              </ScaledScreen>
            </PhoneFrame>
          </div>
        </div>
      </div>
    </section>
  )
}
