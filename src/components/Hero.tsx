import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import portrait from '@/assets/portrait.webp'
import { useLocalTime } from '@/hooks'
import RollLabel from './RollLabel'

export default function Hero() {
  const time = useLocalTime()

  return (
    <section id="top" className="relative overflow-hidden bg-canvas">
      {/* quiet atmospheric light, no lines */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[12%] top-[6%] size-[48rem] rounded-full bg-[radial-gradient(closest-side,#ebe7de,transparent)]" />
        <div className="absolute -left-[18%] bottom-[-30%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,#f1eee8,transparent)]" />
      </div>

      <div className="shell relative grid items-center gap-y-10 pt-28 md:pt-32 lg:min-h-[48rem] lg:grid-cols-12 lg:gap-x-6">
        <div className="relative z-10 lg:col-span-6 lg:pb-24">
          <p className="t-eyebrow rise">Software &amp; Product Engineer</p>

          <h1 className="t-display rise mt-6 max-w-[15ch] [animation-delay:80ms]">
            I design and build digital products people actually use.
          </h1>

          <p className="t-lead rise mt-7 max-w-[33rem] text-slate [animation-delay:160ms]">
            From early idea and prototype to a reliable product in production, I take ownership of the full build —
            interface craft, engineering depth, and delivery.
          </p>

          <div className="rise mt-10 flex flex-wrap items-center gap-3.5 [animation-delay:240ms]">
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

        <div className="rise relative lg:col-span-6 lg:self-end [animation-delay:140ms]">
          <PortraitStage time={time} />
        </div>
      </div>
    </section>
  )
}

/** Large studio portrait set in a soft stone arch, with two glass detail chips. */
function PortraitStage({ time }: { time: string }) {
  return (
    <figure className="relative mx-auto aspect-[1/1.04] w-full max-w-[34rem] lg:max-w-[42rem]">
      {/* deep navy arch with soft studio light behind the head */}
      <div
        aria-hidden
        className="absolute inset-x-[8%] bottom-0 top-[13%] overflow-hidden rounded-t-full bg-[linear-gradient(180deg,#2a3f66_0%,#1d2f50_45%,#162238_100%)] shadow-[0_40px_80px_-40px_rgb(16_25_43/0.55)]"
      >
        <div className="absolute left-1/2 top-[6%] size-[78%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(155_177_209/0.42),transparent)]" />
        <div className="absolute -bottom-[20%] left-1/2 h-[45%] w-[120%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(142_127_107/0.28),transparent)]" />
      </div>
      {/* soft warm halo outside the arch */}
      <div aria-hidden className="absolute inset-x-[2%] bottom-0 top-[8%] -z-10 rounded-t-full bg-[radial-gradient(closest-side,#ece8df,transparent)]" />

      <img
        src={portrait}
        alt="Asad Masood in a white shirt and black tie, arms crossed"
        fetchPriority="high"
        className="relative z-10 block h-full w-full object-contain object-bottom"
      />

      <div className="float-a absolute left-0 top-[30%] z-20 flex items-center gap-3 rounded-2xl bg-white/80 py-2.5 pl-2.5 pr-4 shadow-[0_18px_40px_-18px_rgb(22_34_56/0.4)] backdrop-blur-md sm:left-[-3%]">
        <span className="grid size-9 place-items-center rounded-xl bg-navy/[0.08] text-navy">
          <MapPin size={17} strokeWidth={1.85} aria-hidden />
        </span>
        <span className="leading-tight">
          <span className="block text-[0.75rem] text-muted">Gujranwala, Pakistan</span>
          <span className="block text-sm font-bold text-navy tabular-nums">{time} · UTC+5</span>
        </span>
      </div>

      <div className="float-b absolute bottom-[14%] right-0 z-20 flex items-center gap-3 rounded-2xl bg-white/80 py-3 pl-3.5 pr-4 shadow-[0_18px_40px_-18px_rgb(22_34_56/0.4)] backdrop-blur-md sm:right-[-2%]">
        <span className="relative flex size-2.5" aria-hidden>
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
        </span>
        <span className="leading-tight">
          <span className="block text-sm font-bold text-navy">Open to Projects</span>
          <span className="block text-[0.75rem] text-muted">Remote, Worldwide</span>
        </span>
      </div>
    </figure>
  )
}
