import { useEffect, useRef, useState } from 'react'
import { Code2, Compass, Layers, Rocket } from 'lucide-react'
import { process } from '@/data'
import Reveal from './Reveal'
import SplitText from './SplitText'

const icons = [Compass, Layers, Code2, Rocket]
// Title Case step names, rendered from here so they always read correctly.
const STEP_TITLES = ['Understand', 'Prototype', 'Build', 'Deliver']

// Desktop: smooth wave alternating up → down → up, from checkpoint 01 to checkpoint 04.
const D_PATH = 'M 150 120 C 225 10, 375 10, 450 120 S 675 230, 750 120 S 975 10, 1050 120'
const D_NODES = [150, 450, 750, 1050]

// Mobile: the wave turned vertical and mirrored, bulging left → right → left.
const M_PATH = 'M 36 44 C -8 76, -8 164, 36 196 S 80 316, 36 348 S -8 468, 36 500'
const M_NODES = [44, 196, 348, 500]
const M_HEIGHT = 548

export default function Process() {
  // scroll-driven: the curve draws with the scroll position and reverses when scrolling back up
  const desktopRef = useRef<HTMLDivElement>(null)
  const mobileRef = useRef<HTMLDivElement>(null)
  const dPathRef = useRef<SVGPathElement>(null)
  const mPathRef = useRef<SVGPathElement>(null)
  const [reached, setReached] = useState(0) // checkpoints the line has reached (0–4)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let lastOffset = ''
    const update = () => {
      raf = 0
      const desktop = desktopRef.current
      const showDesktop = !!desktop && desktop.offsetParent !== null
      const box = showDesktop ? desktop : mobileRef.current
      const path = showDesktop ? dPathRef.current : mPathRef.current
      if (!box || !path) return
      const vh = window.innerHeight
      const rect = box.getBoundingClientRect()
      // starts as the curve enters the screen; fully drawn once its bottom is ~80% down the viewport
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.92 - rect.top) / (rect.height + vh * 0.12)))
      const offset = (1 - p).toFixed(4)
      if (offset !== lastOffset) {
        path.style.strokeDashoffset = offset
        lastOffset = offset
      }
      // checkpoints sit at equal steps along the path (0, ⅓, ⅔, 1)
      setReached(p <= 0.005 ? 0 : Math.min(4, Math.floor((p + 0.015) * 3) + 1))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    const onResize = () => {
      lastOffset = ''
      onScroll()
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [])
  const on = (i: number) => (i < reached ? 'is-on' : '')
  const [hovered, setHovered] = useState<number | null>(null)
  const hoverProps = (i: number) => ({
    onMouseEnter: () => setHovered(i),
    onMouseLeave: () => setHovered(null),
  })
  // Hover only changes colour: no scaling of text, so nothing shimmers or trembles.
  const iconState = (i: number) =>
    hovered === i
      ? 'bg-navy text-white shadow-[0_18px_34px_-14px_rgb(22_34_56/0.6),0_0_0_1px_rgb(22_34_56/0.9)]'
      : hovered !== null
        ? // stepped back: the circle stays solid (so the curve stays cut out), only the icon fades
          'bg-surface text-navy/25 shadow-[0_10px_24px_-16px_rgb(22_34_56/0.3),0_0_0_1px_rgb(22_34_56/0.05)]'
        : 'bg-surface text-navy shadow-[0_16px_32px_-14px_rgb(22_34_56/0.45),0_0_0_1px_rgb(22_34_56/0.06)]'
  const bodyState = (i: number) => (hovered === i ? 'text-navy' : 'text-slate')
  // the hovered step stays in focus while the others step back
  const focusState = (i: number) =>
    `transition-opacity duration-300 ease-out ${hovered !== null && hovered !== i ? 'opacity-35' : 'opacity-100'}`

  const renderNode = (i: number, big: boolean) => {
    const Icon = icons[i]
    return (
      <span
        {...hoverProps(i)}
        className={`grid place-items-center rounded-full bg-canvas ${big ? 'size-[4.5rem]' : 'size-12'}`}
      >
        <span
          className={`grid place-items-center rounded-full transition-[background-color,color,box-shadow] duration-300 ease-out ${iconState(i)} ${
            big ? 'size-[3.75rem]' : 'size-10'
          }`}
        >
          <Icon size={big ? 24 : 17} strokeWidth={1.75} aria-hidden />
        </span>
      </span>
    )
  }

  return (
    <section id="process" aria-labelledby="process-title" className="bg-canvas py-28 md:py-44">
      <div className="shell">
        <div className="max-w-[40rem]">
          <Reveal>
            <p className="t-eyebrow">My Process</p>
          </Reveal>
          <SplitText id="process-title" text="From Idea to a Product People Can Use." className="t-h2 mt-4" />
          <Reveal delay={160}>
            <p className="t-lead mt-5 text-slate">
              Four deliberate stages with single-person accountability — from framing the workflow to shipping reliably
              in production.
            </p>
          </Reveal>
        </div>

        <div>
          {/* desktop */}
          <div ref={desktopRef} className="mt-24 hidden md:block">
            <div className="relative mx-auto aspect-[1200/240] w-full">
              <svg viewBox="0 0 1200 240" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
                <path d={D_PATH} fill="none" stroke="var(--color-line)" strokeWidth="1.75" strokeLinecap="round" />
                <path
                  ref={dPathRef}
                  d={D_PATH}
                  pathLength={1}
                  className="wave-path-scroll"
                  fill="none"
                  stroke="var(--color-navy)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              {D_NODES.map((x, i) => (
                <div
                  key={x}
                  className={`wave-node absolute ${on(i)}`}
                  style={{ left: `${(x / 1200) * 100}%`, top: '50%' }}
                >
                  {renderNode(i, true)}
                </div>
              ))}
            </div>

            <ol className="grid grid-cols-4 gap-6">
              {process.map((s, i) => (
                <li key={s.title} {...hoverProps(i)} className={`px-3 text-center ${focusState(i)}`}>
                  <div className="step-mask">
                    <h3
                      className={`step-rise ${on(i)} text-[1.625rem] font-bold leading-tight tracking-[-0.03em] text-navy`}
                      style={{ transitionDelay: '80ms' }}
                    >
                      {STEP_TITLES[i]}
                    </h3>
                  </div>
                  <div className="step-mask mt-2.5">
                    <p
                      className={`step-rise ${on(i)} t-small mx-auto max-w-[16rem] font-medium ${bodyState(i)}`}
                      style={{ transitionDelay: '160ms, 0ms' }}
                    >
                      {s.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* mobile: the curve runs vertically */}
          <div ref={mobileRef} className="relative mt-14 md:hidden" style={{ height: M_HEIGHT }}>
            <div className="absolute inset-y-0 left-3 w-[72px]">
              <svg viewBox={`0 0 72 ${M_HEIGHT}`} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
                <path d={M_PATH} fill="none" stroke="var(--color-line)" strokeWidth="1.75" strokeLinecap="round" />
                <path
                  ref={mPathRef}
                  d={M_PATH}
                  pathLength={1}
                  className="wave-path-scroll"
                  fill="none"
                  stroke="var(--color-navy)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              {M_NODES.map((y, i) => (
                <div
                  key={y}
                  className={`wave-node absolute ${on(i)}`}
                  style={{ left: '50%', top: `${(y / M_HEIGHT) * 100}%` }}
                >
                  {renderNode(i, false)}
                </div>
              ))}
            </div>

            <ol className="relative h-full">
              {process.map((s, i) => (
                <li
                  key={s.title}
                  {...hoverProps(i)}
                  className={`absolute left-[6.5rem] right-0 -translate-y-1/2 ${focusState(i)}`}
                  style={{ top: `${(M_NODES[i] / M_HEIGHT) * 100}%` }}
                >
                  <div className="step-mask">
                    <h3
                      className={`step-rise ${on(i)} text-[1.375rem] font-bold tracking-[-0.025em] text-navy`}
                      style={{ transitionDelay: '80ms' }}
                    >
                      {STEP_TITLES[i]}
                    </h3>
                  </div>
                  <div className="step-mask mt-1">
                    <p
                      className={`step-rise ${on(i)} t-small ${bodyState(i)}`}
                      style={{ transitionDelay: '160ms, 0ms' }}
                    >
                      {s.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
