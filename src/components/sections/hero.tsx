import { sectionCopy } from '@/data/sections'
import { useHeroScroll } from '@/animations/hero'
import ButtonLink from '@/components/ui/button-link'
import SplitText from '@/components/ui/split-text'
import HeroPortrait from './hero-portrait'

const copy = sectionCopy.hero

export default function Hero() {
  const sectionRef = useHeroScroll()

  return (
    <section id="top" ref={sectionRef} aria-labelledby="hero-title" className="relative overflow-hidden bg-canvas">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 max-lg:bg-[linear-gradient(to_bottom,var(--color-canvas)_45%,#e7eef7_100%)] max-lg:*:hidden"
      >
        <div className="absolute -right-[12%] top-[4%] size-[50rem] rounded-full bg-[radial-gradient(closest-side,#ece8e0,transparent)] " />
        <div className="absolute -left-[18%] bottom-[-30%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,#f2efe9,transparent)] " />
      </div>

      <div className="wrapper relative grid items-center gap-y-10 pt-28 md:pt-32 lg:min-h-[48rem] lg:grid-cols-12 lg:gap-x-6">
        <div className="hero-copy relative z-10 lg:col-span-7 lg:pb-24">
          <p className="eyebrow rise max-lg:text-accent">{copy.eyebrow}</p>
          <SplitText as="h1" id="hero-title" onMount delay={120} text={copy.title} className="text-display mt-6 max-w-[16ch]" />
          <p className="text-lead rise mt-7 max-w-[33rem] text-slate [animation-delay:420ms]">{copy.lead}</p>
          <div className="rise mt-10 flex flex-wrap items-center gap-3.5 [animation-delay:540ms]">
            <ButtonLink href="#work" arrow="down">
              {copy.primaryCta}
            </ButtonLink>
            <ButtonLink href="#process" variant="outline">
              {copy.secondaryCta}
            </ButtonLink>
          </div>
        </div>

        <div className="relative lg:col-span-5 lg:self-end">
          <div className="hero-visual lg:-ml-[22%] lg:w-[122%]">
            <HeroPortrait />
          </div>
        </div>
      </div>
    </section>
  )
}
