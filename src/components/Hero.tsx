import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import portrait from '@/assets/portrait.webp'
import RollLabel from './RollLabel'
import SplitText from './SplitText'

/** Point on an ellipse centred at (cx, cy), rotated by `rot` degrees, at parametric angle t (degrees). */
function ellipsePoint(cx: number, cy: number, rx: number, ry: number, rot: number, t: number) {
  const r = (rot * Math.PI) / 180
  const a = (t * Math.PI) / 180
  const x = rx * Math.cos(a)
  const y = ry * Math.sin(a)
  return [cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)] as const
}

// Orbit: a fine tilted ellipse. It starts at a dot on the upper-left, sweeps over the top and
// around the right tip, then runs down under the portrait; a second dot rides on the right side.
const ORBIT = { cx: 300, cy: 350, rx: 320, ry: 170, rot: -32 }
const pt = (t: number) => ellipsePoint(ORBIT.cx, ORBIT.cy, ORBIT.rx, ORBIT.ry, ORBIT.rot, t)
const [O1x, O1y] = pt(232) // start dot
const [O2x, O2y] = pt(118) // end, tucked behind the portrait
const [O3x, O3y] = pt(16) // dot riding the orbit
const ORBIT_PATH = `M ${O1x.toFixed(1)} ${O1y.toFixed(1)} A ${ORBIT.rx} ${ORBIT.ry} ${ORBIT.rot} 1 1 ${O2x.toFixed(1)} ${O2y.toFixed(1)}`

export default function Hero({ ready = true }: { ready?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)

  // Opening shot drifts away as the story begins: text lifts and fades, portrait sinks slower.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const section = sectionRef.current
      if (!section || !textRef.current || !visualRef.current) return
      const p = Math.min(1, Math.max(0, window.scrollY / section.offsetHeight))
      textRef.current.style.transform = `translate3d(0, ${Math.round(-p * 90)}px, 0)`
      textRef.current.style.opacity = (1 - p * 0.9).toFixed(3)
      visualRef.current.style.transform = `translate3d(0, ${Math.round(p * 60)}px, 0)`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="top" ref={sectionRef} className={`relative overflow-hidden bg-canvas ${ready ? '' : 'hero-wait'}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[12%] top-[4%] size-[50rem] rounded-full bg-[radial-gradient(closest-side,#ece8e0,transparent)]" />
        <div className="absolute -left-[18%] bottom-[-30%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,#f2efe9,transparent)]" />
      </div>

      <div className="shell relative grid items-center gap-y-10 pt-28 md:pt-32 lg:min-h-[48rem] lg:grid-cols-12 lg:gap-x-6">
        <div ref={textRef} className="relative z-10 lg:col-span-7 lg:pb-24">
          <p className="t-eyebrow rise">Software &amp; Product Engineer</p>

          <SplitText
            as="h1"
            onMount
            play={ready}
            delay={120}
            text="I design and build digital products people actually use."
            className="t-display mt-6 max-w-[16ch]"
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

        <div className="rise relative lg:col-span-5 lg:self-end [animation-delay:220ms]">
          <div ref={visualRef} className="lg:-ml-[22%] lg:w-[122%]">
            <PortraitStage />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Portrait framed by two soft, overlapping tilted ellipses and a fine open orbit — all static. */
function PortraitStage() {
  return (
    <figure className="relative mx-auto aspect-[1/1.04] w-full max-w-[34rem] lg:max-w-[42rem]">
      <svg viewBox="0 0 600 624" className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="ellBack" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#ece8e1" />
            <stop offset="100%" stopColor="#e2dccf" />
          </linearGradient>
          <linearGradient id="ellFront" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f1ede6" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#e5dfd3" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="orbitStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8e7f6b" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#5f523f" stopOpacity="0.9" />
          </linearGradient>
          <filter id="ellShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="22" stdDeviation="24" floodColor="#162238" floodOpacity="0.08" />
          </filter>
        </defs>

        {/* large ellipse, tilted from lower-left to upper-right behind the portrait */}
        <ellipse
          cx="292"
          cy="330"
          rx="292"
          ry="196"
          transform="rotate(-40 292 330)"
          fill="url(#ellBack)"
          filter="url(#ellShadow)"
        />
        {/* smaller ellipse overlapping on the right, with a soft light rim */}
        <ellipse
          cx="452"
          cy="352"
          rx="178"
          ry="112"
          transform="rotate(-22 452 352)"
          fill="url(#ellFront)"
          stroke="#fff"
          strokeOpacity="0.8"
          strokeWidth="1.5"
          filter="url(#ellShadow)"
        />
        {/* open orbit with end dots */}
        <path d={ORBIT_PATH} fill="none" stroke="url(#orbitStroke)" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx={O1x} cy={O1y} r="4" fill="#8e7f6b" />
        <circle cx={O3x} cy={O3y} r="4.5" fill="#5f523f" />
      </svg>

      <div aria-hidden className="absolute left-1/2 top-[18%] size-[44%] -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />

      <img
        src={portrait}
        alt="Portrait of Asad Masood"
        fetchPriority="high"
        className="relative z-10 block h-full w-full object-contain object-bottom drop-shadow-[0_30px_40px_rgb(22_34_56/0.12)]"
      />
    </figure>
  )
}
