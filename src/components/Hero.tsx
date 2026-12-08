import { ArrowDown, ArrowUpRight } from 'lucide-react'
import portrait from '@/assets/portrait.webp'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-canvas">
      {/* Subtle architectural depth behind hero — whisper-quiet large arc tying left & right together */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-24 top-6 size-[38rem] rounded-full bg-stone/80 blur-3xl" />
        <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="h-full w-full opacity-70">
          <ellipse
            cx="990"
            cy="390"
            rx="540"
            ry="320"
            transform="rotate(-14 990 390)"
            fill="none"
            stroke="#e4e0d7"
            strokeWidth="1"
          />
        </svg>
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
 * Layered sculpted studio ellipses behind Asad's centered genuine portrait,
 * framed by a delicate outer halo and thin orbital arc with subtle endpoints.
 */
function PortraitOrbit() {
  return (
    <figure className="relative mx-auto aspect-[1/1.04] w-full max-w-[35rem] lg:-ml-10 lg:max-w-[39rem]">
      {/* Back layer: sculpted overlapping dimensional ellipses + upper orbital arc */}
      <svg viewBox="0 0 600 624" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="ellipsePrimary" x1="15%" y1="5%" x2="85%" y2="95%">
            <stop offset="0%" stopColor="#f3f0e9" />
            <stop offset="100%" stopColor="#e4dfd4" />
          </linearGradient>
          <linearGradient id="ellipseSecondary" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ebe6dc" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#dcd5c8" stopOpacity="0.82" />
          </linearGradient>
        </defs>

        {/* Outer whisper-fine architectural ellipse halo */}
        <ellipse
          cx="298"
          cy="322"
          rx="232"
          ry="288"
          transform="rotate(-24 298 322)"
          fill="none"
          stroke="#dcd6ca"
          strokeWidth="1"
        />

        {/* Primary sculpted tall ellipse */}
        <ellipse
          cx="296"
          cy="326"
          rx="206"
          ry="268"
          transform="rotate(-24 296 326)"
          fill="url(#ellipsePrimary)"
        />

        {/* Secondary overlapping angled ellipse */}
        <ellipse
          cx="418"
          cy="374"
          rx="186"
          ry="118"
          transform="rotate(-22 418 374)"
          fill="url(#ellipseSecondary)"
          stroke="#ffffff"
          strokeOpacity="0.65"
          strokeWidth="1"
        />

        {/* Back orbital curve sweeping behind the left side of portrait + subtle bronze endpoint */}
        <path
          d="M 52 262 C 118 144, 244 82, 376 102"
          fill="none"
          stroke="#8e7f6b"
          strokeOpacity="0.78"
          strokeWidth="1.25"
        />
        <circle cx="52" cy="262" r="4.25" fill="#8e7f6b" />
      </svg>

      {/* Centered genuine portrait, generous full-height fill */}
      <img
        src={portrait}
        alt="Asad Masood in a white shirt and black tie, arms crossed"
        className="relative z-10 mx-auto block h-full w-[94%] object-contain object-bottom"
      />

      {/* Front layer: thin orbital arc sweeping smoothly over lower foreground + endpoint dot */}
      <svg viewBox="0 0 600 624" className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible" aria-hidden>
        <path
          d="M 548 268 C 562 372, 444 504, 174 584"
          fill="none"
          stroke="#162238"
          strokeOpacity="0.62"
          strokeWidth="1.25"
        />
        <circle cx="548" cy="268" r="3.75" fill="#8e7f6b" />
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
