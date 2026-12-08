import { ArrowDown, ArrowUpRight, BriefcaseBusiness, MapPin } from 'lucide-react'
import portrait from '@/assets/portrait.webp'
import { useLocalTime } from '@/hooks'
import RollLabel from './RollLabel'
import SplitText from './SplitText'

export default function Hero() {
  const time = useLocalTime()

  return (
    <section id="top" className="relative overflow-hidden bg-canvas">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[12%] top-[4%] size-[50rem] rounded-full bg-[radial-gradient(closest-side,#ece8e0,transparent)]" />
        <div className="absolute -left-[18%] bottom-[-30%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,#f2efe9,transparent)]" />
      </div>

      <div className="shell relative grid items-center gap-y-10 pt-28 md:pt-32 lg:min-h-[48rem] lg:grid-cols-12 lg:gap-x-6">
        <div className="relative z-10 lg:col-span-6 lg:pb-24">
          <p className="t-eyebrow rise">Software &amp; Product Engineer</p>

          <SplitText
            as="h1"
            onMount
            delay={120}
            text="I design and build digital products people actually use."
            className="t-display mt-6 max-w-[15ch]"
          />

          <p className="t-lead rise mt-7 max-w-[33rem] text-slate [animation-delay:420ms]">
            From early idea and prototype to a reliable product in production, I take ownership of the full build —
            interface craft, engineering depth, and delivery.
          </p>

          <div className="rise mt-10 flex flex-wrap items-center gap-3.5 [animation-delay:540ms]">
            <a href="#work" className="btn-primary group">
              <RollLabel>See Selected Work</RollLabel>
              <ArrowDown
                size={18}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0.5"
              />
            </a>
            <a href="#process" className="btn-outline group">
              <RollLabel>My Process</RollLabel>
              <ArrowUpRight
                size={17}
                strokeWidth={1.85}
                aria-hidden
                className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        <div className="rise relative lg:col-span-6 lg:self-end [animation-delay:200ms]">
          <PortraitStage time={time} />
        </div>
      </div>
    </section>
  )
}

/** Studio portrait on a soft stone disc, circled by a slowly rotating orbit line. */
function PortraitStage({ time }: { time: string }) {
  return (
    <figure className="relative mx-auto aspect-[1/1.04] w-full max-w-[34rem] lg:max-w-[42rem]">
      {/* soft stone disc */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[10%] aspect-square w-[84%] -translate-x-1/2 rounded-full bg-[linear-gradient(160deg,#f3f0ea_0%,#e6e0d5_100%)]"
      />
      <div aria-hidden className="absolute left-1/2 top-[16%] size-[46%] -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />

      {/* rotating orbit ring with two travelling points */}
      <div aria-hidden className="absolute left-1/2 top-[4%] aspect-square w-[96%] -translate-x-1/2">
        <svg viewBox="0 0 200 200" className="orbit size-full overflow-visible">
          <circle cx="100" cy="100" r="99" fill="none" stroke="#162238" strokeOpacity="0.14" strokeWidth="0.35" />
          <circle cx="100" cy="1" r="1.6" fill="#162238" />
          <circle cx="29.7" cy="170.3" r="1.25" fill="#8e7f6b" />
        </svg>
      </div>

      <img
        src={portrait}
        alt="Asad Masood in a white shirt and black tie, arms crossed"
        fetchPriority="high"
        className="relative z-10 block h-full w-full object-contain object-bottom"
      />

      {/* detail chips — kept clear of the face */}
      <div className="float-a absolute right-0 top-[24%] z-20 flex items-center gap-3 rounded-2xl bg-white/85 p-2.5 pr-4 shadow-[0_18px_40px_-18px_rgb(22_34_56/0.35)] backdrop-blur-md sm:-right-[3%]">
        <span className="grid size-10 place-items-center rounded-xl bg-navy text-white">
          <MapPin size={17} strokeWidth={1.85} aria-hidden />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.8125rem] font-medium text-muted">Gujranwala, Pakistan</span>
          <span className="mt-0.5 block text-[0.9375rem] font-bold text-navy tabular-nums">{time} · PKT</span>
        </span>
      </div>

      <div className="float-b absolute bottom-[16%] left-0 z-20 flex items-center gap-3 rounded-2xl bg-white/85 p-2.5 pr-4 shadow-[0_18px_40px_-18px_rgb(22_34_56/0.35)] backdrop-blur-md sm:-left-[4%]">
        <span className="relative grid size-10 place-items-center rounded-xl bg-navy text-white">
          <BriefcaseBusiness size={17} strokeWidth={1.85} aria-hidden />
          <span className="absolute -right-0.5 -top-0.5 flex size-3" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex size-3 rounded-full border-2 border-white bg-emerald-500" />
          </span>
        </span>
        <span className="leading-tight">
          <span className="block text-[0.8125rem] font-medium text-muted">Remote, Worldwide</span>
          <span className="mt-0.5 block text-[0.9375rem] font-bold text-navy">Open to Projects</span>
        </span>
      </div>
    </figure>
  )
}
