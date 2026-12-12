'use client'

import { useRef, useState } from 'react'
import { Code2, Compass, Layers, Rocket, type LucideIcon } from 'lucide-react'
import { processSteps } from '@/data/process'
import { sectionCopy } from '@/data/sections'
import { useScrollFrame } from '@/hooks/use-scroll-frame'
import { cn } from '@/lib/cn'
import SectionHeading from '@/components/ui/section-heading'

const copy = sectionCopy.process
const STEP_ICONS: LucideIcon[] = [Compass, Layers, Code2, Rocket]

// Desktop: a wave alternating up → down → up through the four checkpoints.
const DESKTOP = {
  width: 1200,
  height: 240,
  path: 'M 150 120 C 225 10, 375 10, 450 120 S 675 230, 750 120 S 975 10, 1050 120',
  nodes: [150, 450, 750, 1050],
}
// Mobile: the same wave turned vertical and mirrored, bulging left → right → left.
const MOBILE = {
  width: 72,
  height: 548,
  path: 'M 36 44 C -8 76, -8 164, 36 196 S 80 316, 36 348 S -8 468, 36 500',
  nodes: [44, 196, 348, 500],
}

/**
 * The four-step process along a curve. Checkpoints and labels are always visible; the line
 * starts as a grey track and is drawn over in navy, driven directly by the scroll position.
 */
export default function Process() {
  const desktopCurveRef = useRef<HTMLDivElement>(null)
  const mobileCurveRef = useRef<HTMLDivElement>(null)
  const desktopPathRef = useRef<SVGPathElement>(null)
  const mobilePathRef = useRef<SVGPathElement>(null)
  const desktopTrackRef = useRef<SVGPathElement>(null)
  const mobileTrackRef = useRef<SVGPathElement>(null)
  const desktopTipRef = useRef<SVGGElement>(null)
  const mobileTipRef = useRef<SVGGElement>(null)
  const [hovered, setHovered] = useState<number | null>(null)

  useScrollFrame(() => {
    const desktopCurve = desktopCurveRef.current
    const showDesktop = desktopCurve !== null && desktopCurve.offsetParent !== null
    const curve = showDesktop ? desktopCurve : mobileCurveRef.current
    const path = showDesktop ? desktopPathRef.current : mobilePathRef.current
    const track = showDesktop ? desktopTrackRef.current : mobileTrackRef.current
    const tip = showDesktop ? desktopTipRef.current : mobileTipRef.current
    if (!curve || !path) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const rect = curve.getBoundingClientRect()
    const vh = window.innerHeight
    // starts as the curve's top passes 85% of the viewport, completes once its middle reaches
    // 45%, so the whole draw happens while the curve is comfortably in view (and rewinds upward)
    const start = vh * 0.85
    const end = vh * 0.45 - rect.height / 2
    const progress = reduce ? 1 : Math.min(1, Math.max(0, (start - rect.top) / Math.max(start - end, 1)))
    const offset = (1 - progress).toFixed(4)
    if (path.style.strokeDashoffset !== offset) path.style.strokeDashoffset = offset
    // glowing tip rides the leading end of the line while it draws
    if (tip && track) {
      // geometry comes from the unscaled track (the drawn path uses pathLength=1)
      const point = track.getPointAtLength(track.getTotalLength() * progress)
      tip.setAttribute('transform', `translate(${point.x.toFixed(1)} ${point.y.toFixed(1)})`)
      tip.style.opacity = progress > 0.005 && progress < 0.995 ? '1' : '0'
    }
  })

  const hoverHandlers = (index: number) => ({
    onMouseEnter: () => setHovered(index),
    onMouseLeave: () => setHovered(null),
  })
  // hover only changes colour (no scaling), so nothing shimmers or trembles
  const iconTone = (index: number) =>
    hovered === index
      ? 'bg-navy text-white shadow-[0_18px_34px_-14px_rgb(22_34_56/0.6),0_0_0_1px_rgb(22_34_56/0.9)]'
      : hovered !== null
        ? // stepped back: the circle stays solid (so the curve stays cut out), only the icon fades
          'bg-surface text-navy/25 shadow-[0_10px_24px_-16px_rgb(22_34_56/0.3),0_0_0_1px_rgb(22_34_56/0.05)]'
        : 'bg-surface text-navy shadow-[0_16px_32px_-14px_rgb(22_34_56/0.45),0_0_0_1px_rgb(22_34_56/0.06)]'
  const labelFocus = (index: number) =>
    cn('transition-opacity duration-300 ease-out', hovered !== null && hovered !== index ? 'opacity-35' : 'opacity-100')
  const bodyTone = (index: number) => (hovered === index ? 'text-navy' : 'text-slate')

  const renderCheckpoint = (index: number, large: boolean) => {
    const Icon = STEP_ICONS[index] ?? Compass
    return (
      <span {...hoverHandlers(index)} className={cn('grid place-items-center rounded-full bg-canvas', large ? 'size-[4.5rem]' : 'size-12')}>
        <span
          className={cn(
            'glass-chip grid place-items-center rounded-full transition-[background-color,color,box-shadow] duration-300 ease-out',
            iconTone(index),
            large ? 'size-[3.75rem]' : 'size-10',
          )}
        >
          <Icon size={large ? 24 : 17} strokeWidth={1.75} aria-hidden />
        </span>
      </span>
    )
  }

  const renderCurve = (
    layout: typeof DESKTOP,
    trackRef: typeof desktopTrackRef,
    pathRef: typeof desktopPathRef,
    tipRef: typeof desktopTipRef,
  ) => (
    <svg viewBox={`0 0 ${layout.width} ${layout.height}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
      {/* grey track the line draws over */}
      <path ref={trackRef} d={layout.path} fill="none" stroke="rgb(22 34 56 / 0.13)" strokeWidth="2" strokeLinecap="round" />
      <path
        ref={pathRef}
        d={layout.path}
        pathLength={1}
        className="curve-draw"
        fill="none"
        stroke="var(--color-navy)"
        strokeWidth="2.25"
        strokeLinecap="round"
      />
      <g ref={tipRef} className="curve-tip" style={{ opacity: 0 }}>
        <circle r="11" fill="var(--color-detail)" opacity="0.18" />
        <circle r="4.5" fill="var(--color-navy)" stroke="var(--color-canvas)" strokeWidth="2" />
      </g>
    </svg>
  )

  return (
    <section id="process" aria-labelledby="process-title" className="glass-clear bg-canvas py-28 md:py-44">
      <div className="shell">
        <SectionHeading className="max-w-[40rem]" eyebrow={copy.eyebrow} title={copy.title} titleId="process-title" lead={copy.lead} />

        {/* desktop: horizontal curve with the labels underneath */}
        <div className="mt-24 hidden md:block">
          <div ref={desktopCurveRef} className="relative mx-auto aspect-[1200/240] w-full">
            {renderCurve(DESKTOP, desktopTrackRef, desktopPathRef, desktopTipRef)}
            {DESKTOP.nodes.map((x, index) => (
              <div
                key={x}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${(x / DESKTOP.width) * 100}%`, top: '50%' }}
              >
                {renderCheckpoint(index, true)}
              </div>
            ))}
          </div>
          <ol className="grid grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <li key={step.title} {...hoverHandlers(index)} className={cn('px-3 text-center', labelFocus(index))}>
                <h3 className="text-[1.625rem] font-bold leading-tight tracking-[-0.03em] text-navy">{step.title}</h3>
                <p className={cn('t-small mx-auto mt-2.5 max-w-[16rem] font-medium transition-colors duration-300', bodyTone(index))}>
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* mobile: the curve runs vertically with the labels beside it */}
        <div ref={mobileCurveRef} className="relative mt-14 md:hidden" style={{ height: MOBILE.height }}>
          <div className="absolute inset-y-0 left-3 w-[72px]">
            {renderCurve(MOBILE, mobileTrackRef, mobilePathRef, mobileTipRef)}
            {MOBILE.nodes.map((y, index) => (
              <div
                key={y}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: '50%', top: `${(y / MOBILE.height) * 100}%` }}
              >
                {renderCheckpoint(index, false)}
              </div>
            ))}
          </div>
          <ol className="relative h-full">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                {...hoverHandlers(index)}
                className={cn('absolute left-[6.5rem] right-0 -translate-y-1/2', labelFocus(index))}
                style={{ top: `${((MOBILE.nodes[index] ?? 0) / MOBILE.height) * 100}%` }}
              >
                <h3 className="text-[1.375rem] font-bold tracking-[-0.025em] text-navy">{step.title}</h3>
                <p className={cn('t-small mt-1 transition-colors duration-300', bodyTone(index))}>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
