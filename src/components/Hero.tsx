import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import portrait from '@/assets/portrait.webp'
import ArrowRoll from './ArrowRoll'
import RollLabel from './RollLabel'
import SplitText from './SplitText'

// Arch stage geometry (viewBox 600 × 624): a tall arch the portrait stands in, a fine outline
// arch tracing around it, and faint concentric arcs inside the crown.
const ARCH = { cx: 300, spring: 330, r: 210 } // spring = where the curve meets the straight sides
const archPath = (r: number) =>
  `M ${ARCH.cx - r} 640 V ${ARCH.spring} A ${r} ${r} 0 0 1 ${ARCH.cx + r} ${ARCH.spring} V 640`
const onOutline = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180
  return [ARCH.cx + r * Math.cos(a), ARCH.spring - r * Math.sin(a)] as const
}
const OUTLINE_R = ARCH.r + 26
const [DOT1x, DOT1y] = onOutline(146, OUTLINE_R)
const [DOT2x, DOT2y] = onOutline(38, OUTLINE_R)

export default function Hero({ ready = true }: { ready?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)

  // Opening shot drifts away as the story begins: text lifts and fades, portrait sinks slower.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let lastP = -1
    const update = () => {
      raf = 0
      const section = sectionRef.current
      if (!section || !textRef.current || !visualRef.current) return
      const p = Math.round(Math.min(1, Math.max(0, window.scrollY / section.offsetHeight)) * 1000) / 1000
      if (p === lastP) return // off-screen or unchanged: no style writes
      lastP = p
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
              <ArrowRoll icon={ArrowDown} size={18} strokeWidth={2} />
            </a>
            <a href="#process" className="btn-outline group">
              <RollLabel>My Process</RollLabel>
              <ArrowRoll icon={ArrowUpRight} size={17} strokeWidth={1.85} />
            </a>
          </div>
        </div>

        <div className="rise relative lg:col-span-5 lg:self-end [animation-delay:220ms]">
          <div ref={visualRef} className="will-change-transform lg:-ml-[22%] lg:w-[122%]">
            <PortraitStage />
          </div>
        </div>
      </div>
    </section>
  )
}

/** Portrait standing in a stone arch, its head rising above the crown, framed by fine linework — all static. */
function PortraitStage() {
  // decorative motion is skipped for people who prefer reduced motion
  const [calm] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const motionRef = useRef<SVGSVGElement>(null)
  const [paused, setPaused] = useState(false)

  // no animation work while the hero is out of view
  useEffect(() => {
    const svg = motionRef.current
    if (!svg || calm) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) svg.unpauseAnimations()
      else svg.pauseAnimations()
      setPaused(!entry.isIntersecting)
    })
    io.observe(svg)
    return () => io.disconnect()
  }, [calm])

  return (
    <figure className="relative mx-auto aspect-[1/1.04] w-full max-w-[34rem] lg:max-w-[42rem]">
      <svg
        viewBox="0 0 600 624"
        className="pointer-events-none absolute inset-0 size-full overflow-visible [clip-path:inset(-40%_-40%_0_-40%)]"
        aria-hidden
      >
        <defs>
          <linearGradient id="archFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ebe6de" />
            <stop offset="100%" stopColor="#ddd6c9" />
          </linearGradient>
          <radialGradient id="archGlow" cx="50%" cy="22%" r="55%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <filter id="archShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="30" stdDeviation="32" floodColor="#162238" floodOpacity="0.12" />
          </filter>
        </defs>

        {/* fine outline arch tracing around the stage */}
        <path d={archPath(OUTLINE_R)} fill="none" stroke="#162238" strokeOpacity="0.16" strokeWidth="1.2" />
        {/* the arch itself */}
        <path d={`${archPath(ARCH.r)} Z`} fill="url(#archFill)" filter="url(#archShadow)" />
        <path d={`${archPath(ARCH.r)} Z`} fill="url(#archGlow)" />
      </svg>

      {/* moving linework lives on its own light layer (no filters), paused while off-screen */}
      <svg
        ref={motionRef}
        viewBox="0 0 600 624"
        className={`pointer-events-none absolute inset-0 size-full overflow-visible ${paused ? 'motion-paused' : ''}`}
        aria-hidden
      >
        {calm ? (
          <>
            <circle cx={DOT1x} cy={DOT1y} r="4.5" fill="#162238" />
            <circle cx={DOT2x} cy={DOT2y} r="3.5" fill="#8e7f6b" />
          </>
        ) : (
          <>
            {/* the dots glide slowly back and forth along the outline arch */}
            <circle r="4.5" fill="#162238">
              <animateMotion
                dur="19s"
                repeatCount="indefinite"
                path={archPath(OUTLINE_R)}
                keyPoints="0.27;0.47;0.27"
                keyTimes="0;0.5;1"
                calcMode="spline"
                keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
              />
            </circle>
            <circle r="3.5" fill="#8e7f6b">
              <animateMotion
                dur="23s"
                repeatCount="indefinite"
                path={archPath(OUTLINE_R)}
                keyPoints="0.73;0.55;0.73"
                keyTimes="0;0.5;1"
                calcMode="spline"
                keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
              />
            </circle>
          </>
        )}

        {/* concentric arcs in the crown */}
        {[150, 96].map((r) => (
          <path
            key={r}
            d={`M ${ARCH.cx - r} ${ARCH.spring} A ${r} ${r} 0 0 1 ${ARCH.cx + r} ${ARCH.spring}`}
            fill="none"
            stroke="#fff"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            className={calm ? '' : 'arc-breathe'}
            style={{ animationDelay: `${r === 150 ? 0 : -3.5}s` }}
          />
        ))}
      </svg>

      <img
        src={portrait}
        alt="Portrait of Asad Masood"
        width={1236}
        height={1311}
        fetchPriority="high"
        decoding="async"
        className="absolute bottom-0 left-[6%] z-10 block h-auto w-[88%] drop-shadow-[0_30px_40px_rgb(22_34_56/0.14)]"
      />
    </figure>
  )
}
