import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import portrait from '@/assets/portrait.webp'
import RollLabel from './RollLabel'
import SplitText from './SplitText'

/** Equilateral triangle with rounded corners, as an SVG path. */
function roundedTriangle(cx: number, cy: number, R: number, r: number, rotation = -90) {
  const pts = [0, 1, 2].map((i) => {
    const a = ((rotation + i * 120) * Math.PI) / 180
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as const
  })
  const d = r * Math.sqrt(3) // tangent length for a 60° corner
  const unit = (from: readonly number[], to: readonly number[]) => {
    const dx = to[0] - from[0]
    const dy = to[1] - from[1]
    const len = Math.hypot(dx, dy)
    return [dx / len, dy / len]
  }
  let path = ''
  pts.forEach((p, i) => {
    const prev = pts[(i + 2) % 3]
    const next = pts[(i + 1) % 3]
    const up = unit(p, prev)
    const un = unit(p, next)
    const a = `${(p[0] + up[0] * d).toFixed(2)} ${(p[1] + up[1] * d).toFixed(2)}`
    const b = `${(p[0] + un[0] * d).toFixed(2)} ${(p[1] + un[1] * d).toFixed(2)}`
    path += `${i === 0 ? 'M' : 'L'} ${a} A ${r} ${r} 0 0 1 ${b} `
  })
  return `${path}Z`
}

const TRI_BACK = roundedTriangle(300, 340, 262, 74)
const TRI_FRONT = roundedTriangle(372, 392, 178, 52, -30)
const TRI_ORBIT = roundedTriangle(300, 330, 312, 92)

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

/** Portrait framed by two overlapping rounded triangles and a fine triangular outline — all static. */
function PortraitStage() {
  return (
    <figure className="relative mx-auto aspect-[1/1.04] w-full max-w-[34rem] lg:max-w-[42rem]">
      <svg viewBox="0 0 600 624" className="pointer-events-none absolute inset-0 size-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id="triBack" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#f3f0ea" />
            <stop offset="100%" stopColor="#e4ded3" />
          </linearGradient>
          <linearGradient id="triFront" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e9e4da" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#d9d2c4" stopOpacity="0.85" />
          </linearGradient>
          <filter id="triShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="24" stdDeviation="22" floodColor="#162238" floodOpacity="0.1" />
          </filter>
        </defs>

        <g>
          <path d={TRI_BACK} fill="url(#triBack)" filter="url(#triShadow)" />
        </g>
        <g>
          <path d={TRI_FRONT} fill="url(#triFront)" />
        </g>
        <g>
          <path d={TRI_ORBIT} fill="none" stroke="#162238" strokeOpacity="0.16" strokeWidth="1.1" />
          <circle cx="300" cy="110" r="4.5" fill="#162238" />
          <circle cx="435.1" cy="252" r="3.5" fill="#8e7f6b" />
        </g>
      </svg>

      <div aria-hidden className="absolute left-1/2 top-[18%] size-[44%] -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />

      <img
        src={portrait}
        alt="Asad Masood in a white shirt and black tie, arms crossed"
        fetchPriority="high"
        className="relative z-10 block h-full w-full object-contain object-bottom drop-shadow-[0_30px_40px_rgb(22_34_56/0.12)]"
      />
    </figure>
  )
}
