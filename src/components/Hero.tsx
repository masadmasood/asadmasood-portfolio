import { ArrowUpRight } from 'lucide-react'
import portrait from '@/assets/portrait.webp'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-canvas">
      {/* subtle editorial atmosphere — no bars, no heavy gradients */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-12 size-[34rem] rounded-full bg-stone/70 blur-3xl" />
      </div>

      <div className="shell relative grid items-center gap-y-12 pt-28 pb-12 md:pt-32 lg:min-h-[44rem] lg:grid-cols-12 lg:gap-x-10 lg:pb-0">
        <div className="relative z-10 lg:col-span-7 lg:pb-20">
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
              <ArrowUpRight
                size={18}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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

        <div className="rise relative lg:col-span-5 lg:self-end lg:-mt-4 [animation-delay:110ms]">
          <PortraitOrbit />
        </div>
      </div>

      <HeroHorizon />
    </section>
  )
}

/**
 * Overlapping warm-stone ellipses behind Asad's genuine portrait, with a thin
 * orbital arc and subtle endpoints sweeping behind the head and across the foreground.
 */
function PortraitOrbit() {
  return (
    <figure className="relative mx-auto aspect-[1/1.02] w-full max-w-[34rem] lg:-ml-10 lg:max-w-[38rem]">
      {/* Back layer: overlapping organic ellipses + upper-left orbital segment */}
      <svg viewBox="0 0 600 612" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <ellipse
          cx="288"
          cy="322"
          rx="206"
          ry="272"
          transform="rotate(-28 288 322)"
          fill="#efece5"
        />
        <ellipse
          cx="412"
          cy="374"
          rx="184"
          ry="122"
          transform="rotate(-24 412 374)"
          fill="#e6e1d7"
          fillOpacity="0.82"
        />
        {/* Back orbital arc + left endpoint dot */}
        <path
          d="M 54 246 C 118 142, 230 94, 342 108"
          fill="none"
          stroke="#8e7f6b"
          strokeOpacity="0.72"
          strokeWidth="1.25"
        />
        <circle cx="54" cy="246" r="4.25" fill="#8e7f6b" />
      </svg>

      {/* Genuine portrait — large, balanced alongside headline */}
      <img
        src={portrait}
        alt="Asad Masood in a white shirt and black tie, arms crossed"
        className="relative z-10 mx-auto block h-full w-[92%] object-contain object-bottom"
      />

      {/* Front layer: sleek orbital line sweeping across lower-right foreground + endpoint dot */}
      <svg viewBox="0 0 600 612" className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible" aria-hidden>
        <path
          d="M 556 266 C 570 364, 456 498, 176 592"
          fill="none"
          stroke="#162238"
          strokeOpacity="0.58"
          strokeWidth="1.25"
        />
        <circle cx="556" cy="308" r="3.5" fill="#8e7f6b" />
      </svg>
    </figure>
  )
}

/** Clean architectural horizon separating Hero and Selected Work without yellow cream tint. */
function HeroHorizon() {
  return (
    <div className="relative z-20 -mt-10 md:-mt-14" aria-hidden>
      <svg viewBox="0 0 1440 88" preserveAspectRatio="none" className="block h-12 w-full md:h-[4.5rem]">
        <path d="M 0 64 C 360 14, 780 14, 1120 46 C 1270 60, 1370 50, 1440 36 L 1440 88 L 0 88 Z" fill="var(--color-surface)" />
        <path
          d="M 0 64 C 360 14, 780 14, 1120 46 C 1270 60, 1370 50, 1440 36"
          fill="none"
          stroke="var(--color-line)"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
