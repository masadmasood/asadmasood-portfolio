import { ArrowDown, ArrowUpRight } from 'lucide-react'
import portrait from '@/assets/portrait.webp'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-canvas">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-10 size-[36rem] rounded-full bg-stone/75 blur-3xl" />
      </div>

      <div className="shell relative grid items-center gap-y-12 pb-12 pt-28 md:pt-32 lg:min-h-[45rem] lg:grid-cols-12 lg:gap-x-8 lg:pb-0">
        <div className="relative z-10 lg:col-span-7 lg:pb-16">
          <p className="t-eyebrow rise">Software &amp; Product Engineer</p>

          <h1 className="t-display rise mt-6 max-w-[16ch] [animation-delay:70ms]">
            I design and build digital products people actually use.
          </h1>

          <p className="t-lead rise mt-7 max-w-[33rem] text-slate [animation-delay:140ms]">
            From early idea and prototype to a reliable product in production, I take ownership of the full build —
            interface craft, engineering depth, and delivery.
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-4 [animation-delay:210ms]">
            <a href="#work" className="btn-primary group">
              <span>See Selected Work</span>
              <ArrowDown
                size={18}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-y-0.5"
              />
            </a>
            <a href="#process" className="btn-outline group">
              <span>My Process</span>
              <ArrowUpRight
                size={17}
                strokeWidth={1.85}
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        <div className="rise relative lg:col-span-5 lg:-mt-6 lg:self-end [animation-delay:110ms]">
          <PortraitOrbit />
        </div>
      </div>

      <HeroHorizon />
    </section>
  )
}

/**
 * Two overlapping organic rounded-triangle shapes behind Asad's centered genuine portrait,
 * encircled by a thin circular orbital line with subtle endpoint dots.
 */
function PortraitOrbit() {
  return (
    <figure className="relative mx-auto aspect-[1/1.04] w-full max-w-[35rem] lg:-ml-8 lg:max-w-[39rem]">
      {/* Back layer: two overlapping rounded-triangle shapes + back half of circular orbit */}
      <svg viewBox="0 0 600 624" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        {/* Primary soft rounded triangle */}
        <path
          d="M 332 76 C 398 70, 502 224, 514 334 C 526 444, 424 552, 294 558 C 164 564, 72 478, 86 362 C 100 246, 266 82, 332 76 Z"
          fill="#efece5"
        />
        {/* Secondary overlapping rounded triangle */}
        <path
          d="M 468 206 C 530 226, 566 334, 530 420 C 494 506, 366 566, 272 544 C 178 522, 160 420, 224 342 C 288 264, 406 186, 468 206 Z"
          fill="#e5e0d6"
          fillOpacity="0.78"
        />
        {/* Back circular orbital arc sweeping behind head + left endpoint dot */}
        <path
          d="M 60 282 A 244 244 0 0 1 428 112"
          fill="none"
          stroke="#8e7f6b"
          strokeOpacity="0.72"
          strokeWidth="1.25"
        />
        <circle cx="60" cy="282" r="4.25" fill="#8e7f6b" />
      </svg>

      {/* Centered genuine portrait, generous full-height fill */}
      <img
        src={portrait}
        alt="Asad Masood in a white shirt and black tie, arms crossed"
        className="relative z-10 mx-auto block h-full w-[94%] object-contain object-bottom"
      />

      {/* Front layer: circular orbital line wrapping smoothly across lower foreground + endpoint dot */}
      <svg viewBox="0 0 600 624" className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible" aria-hidden>
        <path
          d="M 526 244 A 244 244 0 0 1 168 552"
          fill="none"
          stroke="#162238"
          strokeOpacity="0.58"
          strokeWidth="1.25"
        />
        <circle cx="526" cy="244" r="3.75" fill="#8e7f6b" />
      </svg>
    </figure>
  )
}

/** Smooth horizon bridging Hero directly into the unified Selected Work canvas. */
function HeroHorizon() {
  return (
    <div className="relative z-20 -mt-10 md:-mt-14" aria-hidden>
      <svg viewBox="0 0 1440 84" preserveAspectRatio="none" className="block h-12 w-full md:h-[4.25rem]">
        <path d="M 0 60 C 360 14, 780 14, 1120 44 C 1270 58, 1370 48, 1440 34 L 1440 84 L 0 84 Z" fill="#ebe7df" />
        <path
          d="M 0 60 C 360 14, 780 14, 1120 44 C 1270 58, 1370 48, 1440 34"
          fill="none"
          stroke="#dcd7cd"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
