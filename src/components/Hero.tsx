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

// Orbit ring around the portrait. It starts at a dot on the left and rises behind the head;
// from a dot on the right it sweeps down in front of the shoulders and fades out.
const RING = { cx: 300, cy: 330, rx: 268, ry: 230, rot: 10 }
const ringPt = (t: number) => ellipsePoint(RING.cx, RING.cy, RING.rx, RING.ry, RING.rot, t)
const arc = (from: number, to: number) => {
  const [x1, y1] = ringPt(from)
  const [x2, y2] = ringPt(to)
  const large = (((to - from) % 360) + 360) % 360 > 180 ? 1 : 0
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${RING.rx} ${RING.ry} ${RING.rot} ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`
}
const RING_BACK = arc(180, 264) // left dot → behind the head
const RING_FRONT = arc(0, 112) // right dot → across the shoulders
const [LDx, LDy] = ringPt(180)
const [RDx, RDy] = ringPt(0)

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

/** Portrait on soft layered ellipses with an orbit line passing behind and in front of it — all static. */
function PortraitStage() {
  return (
    <figure className="relative mx-auto aspect-[1/1.04] w-full max-w-[34rem] lg:max-w-[42rem]">
      <svg viewBox="0 0 600 624" className="pointer-events-none absolute inset-0 size-full overflow-visible [clip-path:inset(-40%_-40%_0_-40%)]" aria-hidden>
        <defs>
          <linearGradient id="shapeBack" x1="70%" y1="0%" x2="20%" y2="100%">
            <stop offset="0%" stopColor="#ece7df" />
            <stop offset="100%" stopColor="#e2dbce" />
          </linearGradient>
          <linearGradient id="shapeRight" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#f3efe9" />
            <stop offset="100%" stopColor="#e3dccf" />
          </linearGradient>
          <linearGradient id="shapeBase" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#efebe4" />
            <stop offset="100%" stopColor="#e5dfd4" />
          </linearGradient>
          <linearGradient id="orbitFront" gradientUnits="userSpaceOnUse" x1="570" y1="0" x2="170" y2="0">
            <stop offset="0%" stopColor="#5f523f" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#6d604c" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#6d604c" stopOpacity="0" />
          </linearGradient>
          <filter id="shapeShadow" x="-25%" y="-25%" width="150%" height="150%">
            <feDropShadow dx="0" dy="26" stdDeviation="28" floodColor="#162238" floodOpacity="0.1" />
          </filter>
        </defs>

        {/* large shape tilted behind the head */}
        <ellipse cx="290" cy="330" rx="300" ry="190" transform="rotate(-40 290 330)" fill="url(#shapeBack)" filter="url(#shapeShadow)" />
        {/* smaller ellipse on the right */}
        <ellipse cx="468" cy="300" rx="150" ry="98" transform="rotate(-22 468 300)" fill="url(#shapeRight)" filter="url(#shapeShadow)" />
        {/* pale base the portrait rests on */}
        <ellipse cx="380" cy="664" rx="350" ry="104" transform="rotate(-4 380 664)" fill="url(#shapeBase)" filter="url(#shapeShadow)" />
        {/* orbit, back part */}
        <path d={RING_BACK} fill="none" stroke="#8e7f6b" strokeOpacity="0.75" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx={LDx} cy={LDy} r="4" fill="#8e7f6b" />
      </svg>

      <div aria-hidden className="absolute left-1/2 top-[16%] size-[42%] -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />

      <img
        src={portrait}
        alt="Portrait of Asad Masood"
        fetchPriority="high"
        className="absolute bottom-0 left-[6%] z-10 block w-[88%] drop-shadow-[0_30px_40px_rgb(22_34_56/0.12)]"
      />

      {/* orbit, front part: crosses in front of the shoulders */}
      <svg viewBox="0 0 600 624" className="pointer-events-none absolute inset-0 z-20 size-full overflow-visible [clip-path:inset(-40%_-40%_0_-40%)]" aria-hidden>
        <path d={RING_FRONT} fill="none" stroke="url(#orbitFront)" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx={RDx} cy={RDy} r="4.5" fill="#5f523f" />
      </svg>
    </figure>
  )
}
