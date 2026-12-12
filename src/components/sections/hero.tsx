'use client'

import { useRef } from 'react'
import { sectionCopy } from '@/data/sections'
import { useScrollFrame } from '@/hooks/use-scroll-frame'
import ButtonLink from '@/components/ui/button-link'
import SplitText from '@/components/ui/split-text'
import HeroPortrait from './hero-portrait'

const copy = sectionCopy.hero

/** Opening section: headline, introduction and calls to action beside the portrait stage. */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const lastProgress = useRef(-1)

  // As the story begins the text lifts and fades while the portrait sinks more slowly.
  useScrollFrame(() => {
    const section = sectionRef.current
    const text = textRef.current
    const visual = visualRef.current
    if (!section || !text || !visual || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const progress = Math.round(Math.min(1, Math.max(0, window.scrollY / section.offsetHeight)) * 1000) / 1000
    if (progress === lastProgress.current) return // off-screen or unchanged: no style writes
    lastProgress.current = progress
    text.style.transform = `translate3d(0, ${Math.round(-progress * 90)}px, 0)`
    text.style.opacity = (1 - progress * 0.9).toFixed(3)
    visual.style.transform = `translate3d(0, ${Math.round(progress * 60)}px, 0)`
  })

  return (
    <section id="top" ref={sectionRef} aria-labelledby="hero-title" className="glass-clear relative overflow-hidden bg-canvas">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[12%] top-[4%] size-[50rem] rounded-full bg-[radial-gradient(closest-side,#ece8e0,transparent)] glass-hide" />
        <div className="absolute -left-[18%] bottom-[-30%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,#f2efe9,transparent)] glass-hide" />
      </div>

      <div className="shell relative grid items-center gap-y-10 pt-28 md:pt-32 lg:min-h-[48rem] lg:grid-cols-12 lg:gap-x-6">
        <div ref={textRef} className="relative z-10 lg:col-span-7 lg:pb-24">
          <p className="t-eyebrow rise">{copy.eyebrow}</p>
          <SplitText as="h1" id="hero-title" onMount delay={120} text={copy.title} className="t-display mt-6 max-w-[16ch]" />
          <p className="t-lead rise mt-7 max-w-[33rem] text-slate [animation-delay:420ms]">{copy.lead}</p>
          <div className="rise mt-10 flex flex-wrap items-center gap-3.5 [animation-delay:540ms]">
            <ButtonLink href="#work" arrow="down">
              {copy.primaryCta}
            </ButtonLink>
            <ButtonLink href="#process" variant="outline">
              {copy.secondaryCta}
            </ButtonLink>
          </div>
        </div>

        <div className="rise relative lg:col-span-5 lg:self-end [animation-delay:220ms]">
          <div ref={visualRef} className="will-change-transform lg:-ml-[22%] lg:w-[122%]">
            <HeroPortrait />
          </div>
        </div>
      </div>
    </section>
  )
}
