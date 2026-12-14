'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { CaseStory } from '@/types/content'
import { cn } from '@/lib/cn'
import PhoneFrame from '@/components/visuals/phone-frame'
import ScaledScreen from '@/components/visuals/scaled-screen'
import { SCREEN_SIZE } from '@/components/visuals/screens/screen-size'
import VccsJourneyScreen from '@/components/visuals/screens/vccs-journey-screen'

export default function CaseJourney(story: Pick<Extract<CaseStory, { mode: 'journey' }>, 'title' | 'lead' | 'steps'>) {
  const [active, setActive] = useState(0)
  const { steps } = story
  const step = steps[active]!
  const control =
    'grid size-11 place-items-center rounded-full border border-white/40 transition-colors enabled:hover:bg-white enabled:hover:text-navy disabled:opacity-30'
  return (
    <section
      id="story"
      aria-labelledby="journey-title"
      data-chapter="Journey"
      className="cs-chapter cs-section overflow-hidden bg-[var(--cs-deep)] text-white"
    >
      <div className="wrapper grid items-center gap-9 md:grid-cols-[1.15fr_1fr] md:gap-12">
        <div className="relative z-10 max-w-[35rem]">
          <p className="cs-eyebrow cs-chapter-eyebrow text-white/70">Student journey</p>
          <h2 id="journey-title" className="section-title mt-5 text-white">
            {story.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/75">{story.lead}</p>
          <ol className="mt-7 flex gap-2 sm:gap-3 md:mt-10">
            {steps.map((item, i) => (
              <li key={item.title} className="flex-1">
                <button
                  type="button"
                  className={cn(
                    'w-full border-b-2 py-3 text-left text-sm font-bold tabular-nums transition-colors hover:text-white',
                    active === i ? 'border-white text-white' : 'border-white/20 text-white/60',
                  )}
                  aria-current={active === i ? 'step' : undefined}
                  aria-label={`Step ${i + 1}: ${item.title}`}
                  onClick={() => setActive(i)}
                >
                  0{i + 1}
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-5 flex items-center justify-between gap-3">
            <h3 className="text-2xl font-bold tracking-tight">{step.title}</h3>
            <div className="flex gap-2">
              <button className={control} type="button" aria-label="Previous step" disabled={!active} onClick={() => setActive(active - 1)}>
                <ArrowLeft size={19} />
              </button>
              <button
                className={control}
                type="button"
                aria-label="Next step"
                disabled={active === steps.length - 1}
                onClick={() => setActive(active + 1)}
              >
                <ArrowRight size={19} />
              </button>
            </div>
          </div>
          <p className="mt-3 min-h-[5em] leading-relaxed text-white/80" aria-live="polite">
            <span className="sr-only">{step.title}: </span>
            {step.detail}
          </p>
        </div>
        <figure className="relative isolate mx-auto w-[min(75%,16rem)]">
          <div
            aria-hidden
            className="absolute top-1/2 left-1/2 -z-10 aspect-square w-[180%] -translate-1/2 rounded-full border border-white/15 bg-[radial-gradient(circle,#425370,transparent_72%)] shadow-[0_0_0_52px_#ffffff06,0_0_0_106px_#ffffff04]"
          />
          <PhoneFrame>
            <ScaledScreen {...SCREEN_SIZE.mobile} label={`Illustrative VCCS screen: ${step.title}`}>
              <div key={active} className="cs-screen-swap h-full">
                <VccsJourneyScreen step={active} />
              </div>
            </ScaledScreen>
          </PhoneFrame>
        </figure>
      </div>
    </section>
  )
}
