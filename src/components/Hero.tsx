import { ArrowDownRight, Mail } from 'lucide-react'
import portrait from '@/assets/portrait.webp'
import { EMAIL } from '@/data'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-haze">
      {/* background texture: column lines and a soft light field */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-columns absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_40%,transparent)]" />
        <div className="absolute -left-48 top-10 size-[40rem] rounded-full bg-white/60 blur-3xl" />
        <div className="absolute right-[8%] top-[18%] hidden size-2 rounded-full bg-steel/40 md:block" />
        <div className="absolute right-[38%] top-[14%] hidden h-px w-24 bg-navy/15 md:block" />
      </div>

      <div className="shell relative grid items-center gap-y-6 pt-32 md:grid-cols-12 md:gap-x-8 md:pt-36 lg:min-h-[48rem]">
        <div className="relative z-10 pb-8 md:col-span-6 md:pb-36">
          <p className="t-kicker rise">Software engineer and full-stack developer</p>
          <h1 className="t-display rise mt-7 [animation-delay:60ms]">
            I design and build digital products people actually use.
          </h1>
          <p className="t-lead rise mt-8 max-w-[31rem] [animation-delay:140ms]">
            From a rough idea to a reliable product in production. I own the full build: interface, engineering and
            delivery.
          </p>
          <div className="rise mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 [animation-delay:220ms]">
            <a
              href="#work"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-navy pl-7 pr-2 font-medium text-white transition-colors hover:bg-ink"
            >
              See selected work
              <span className="grid size-10 place-items-center rounded-full bg-white/12 transition-transform group-hover:rotate-45">
                <ArrowDownRight size={18} strokeWidth={2} aria-hidden />
              </span>
            </a>
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-3 font-medium text-navy">
              <span className="grid size-10 place-items-center rounded-full border border-navy/20 bg-white/60">
                <Mail size={17} strokeWidth={1.8} aria-hidden />
              </span>
              Start a project
            </a>
          </div>
        </div>

        <div className="rise relative md:col-span-6 md:self-end [animation-delay:100ms]">
          <PortraitOrbit />
        </div>
      </div>

      <HeroWave />
    </section>
  )
}

/**
 * Two overlapping ellipses behind the cut-out portrait, with a thin orbital arc
 * that passes behind the head and in front of the shoulders.
 */
function PortraitOrbit() {
  return (
    <figure className="relative mx-auto aspect-[1/1.02] w-full max-w-[38rem] md:-mr-6 lg:-mr-10">
      <svg viewBox="0 0 600 612" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        <ellipse cx="300" cy="330" rx="210" ry="268" transform="rotate(-24 300 330)" fill="#d4dfee" />
        <ellipse cx="420" cy="360" rx="165" ry="120" transform="rotate(-18 420 360)" fill="#bfd0e7" fillOpacity="0.8" />
        <ellipse
          cx="300"
          cy="330"
          rx="232"
          ry="290"
          transform="rotate(-24 300 330)"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.9"
          strokeWidth="1.5"
        />
        {/* back half of the orbit */}
        <path d="M 58 238 C 120 120, 260 70, 382 96" fill="none" stroke="#1e2b47" strokeOpacity="0.35" strokeWidth="1.25" />
        <circle cx="58" cy="238" r="4.5" fill="#b48a45" />
      </svg>

      <img
        src={portrait}
        alt="Asad Masood in a white shirt and black tie, arms crossed"
        className="absolute bottom-0 left-[49%] w-[80%] -translate-x-1/2"
      />

      <svg viewBox="0 0 600 612" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        {/* front half of the orbit */}
        <path
          d="M 382 96 C 520 124, 600 196, 566 300 C 530 410, 380 520, 150 590"
          fill="none"
          stroke="#1e2b47"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        <circle cx="566" cy="300" r="3" fill="#1e2b47" fillOpacity="0.5" />
      </svg>
    </figure>
  )
}

/** Curved edge that closes the hero and crops the portrait, with a fine line along it. */
function HeroWave() {
  return (
    <svg
      viewBox="0 0 1440 140"
      preserveAspectRatio="none"
      className="relative -mt-[9vw] block h-[9vw] min-h-14 w-full md:-mt-[7vw] md:h-[7vw]"
      aria-hidden
    >
      <path d="M0 96 C 360 10, 760 10, 1060 70 C 1240 106, 1360 86, 1440 58 L1440 140 L0 140 Z" fill="var(--color-porcelain)" />
      <path
        d="M0 96 C 360 10, 760 10, 1060 70 C 1240 106, 1360 86, 1440 58"
        fill="none"
        stroke="var(--color-brass)"
        strokeOpacity="0.7"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
