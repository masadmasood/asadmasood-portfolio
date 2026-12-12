'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { images } from '@/data/site'
import { usePrefersReducedMotion } from '@/hooks/use-prefers-reduced-motion'

// Arch stage geometry (viewBox 600 × 624): a tall arch the portrait stands in, a fine outline
// arch tracing around it, and faint concentric arcs inside the crown.
const ARCH = { cx: 300, spring: 330, radius: 210 } // spring: where the curve meets the straight sides
const OUTLINE_RADIUS = ARCH.radius + 26
const CROWN_ARCS = [150, 96]
const NAVY = '#162238'
const BRONZE = '#8e7f6b'

const archPath = (radius: number) =>
  `M ${ARCH.cx - radius} 640 V ${ARCH.spring} A ${radius} ${radius} 0 0 1 ${ARCH.cx + radius} ${ARCH.spring} V 640`

const pointOnOutline = (degrees: number) => {
  const angle = (degrees * Math.PI) / 180
  return { x: ARCH.cx + OUTLINE_RADIUS * Math.cos(angle), y: ARCH.spring - OUTLINE_RADIUS * Math.sin(angle) }
}

// Dots glide back and forth along the outline arch (keyPoints are fractions of its length).
const ORBIT_DOTS = [
  { radius: 4.5, fill: NAVY, duration: '19s', keyPoints: '0.27;0.47;0.27', rest: pointOnOutline(146) },
  { radius: 3.5, fill: BRONZE, duration: '23s', keyPoints: '0.73;0.55;0.73', rest: pointOnOutline(38) },
]

/** Portrait standing in a stone arch, its head rising above the crown, framed by fine linework. */
export default function HeroPortrait() {
  const calm = usePrefersReducedMotion()
  const motionRef = useRef<SVGSVGElement>(null)
  const [paused, setPaused] = useState(false)

  // no animation work while the hero is out of view
  useEffect(() => {
    const svg = motionRef.current
    if (!svg || calm) return
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry?.isIntersecting ?? true
      if (visible) svg.unpauseAnimations()
      else svg.pauseAnimations()
      setPaused(!visible)
    })
    observer.observe(svg)
    return () => observer.disconnect()
  }, [calm])

  return (
    <figure className="glass-fade-bottom relative mx-auto aspect-[1/1.04] w-full max-w-[34rem] lg:max-w-[42rem]">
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
            <feDropShadow dx="0" dy="30" stdDeviation="32" floodColor={NAVY} floodOpacity="0.12" />
          </filter>
        </defs>
        <path d={archPath(OUTLINE_RADIUS)} fill="none" stroke={NAVY} strokeOpacity="0.16" strokeWidth="1.2" />
        <path d={`${archPath(ARCH.radius)} Z`} fill="url(#archFill)" filter="url(#archShadow)" />
        <path d={`${archPath(ARCH.radius)} Z`} fill="url(#archGlow)" />
      </svg>

      {/* moving linework lives on its own light layer (no filters), paused while off-screen */}
      <svg
        ref={motionRef}
        viewBox="0 0 600 624"
        className={`pointer-events-none absolute inset-0 size-full overflow-visible ${paused ? 'motion-paused' : ''}`}
        aria-hidden
      >
        {ORBIT_DOTS.map((dot) =>
          calm ? (
            <circle key={dot.fill} cx={dot.rest.x} cy={dot.rest.y} r={dot.radius} fill={dot.fill} />
          ) : (
            <circle key={dot.fill} r={dot.radius} fill={dot.fill}>
              <animateMotion
                dur={dot.duration}
                repeatCount="indefinite"
                path={archPath(OUTLINE_RADIUS)}
                keyPoints={dot.keyPoints}
                keyTimes="0;0.5;1"
                calcMode="spline"
                keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
              />
            </circle>
          ),
        )}
        {CROWN_ARCS.map((radius, index) => (
          <path
            key={radius}
            d={`M ${ARCH.cx - radius} ${ARCH.spring} A ${radius} ${radius} 0 0 1 ${ARCH.cx + radius} ${ARCH.spring}`}
            fill="none"
            stroke="#fff"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            className={calm ? undefined : 'arc-breathe'}
            style={{ animationDelay: `${index * -3.5}s` }}
          />
        ))}
      </svg>

      <Image
        src={images.portrait.src}
        alt={images.portrait.alt}
        width={images.portrait.width}
        height={images.portrait.height}
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1024px) 40vw, 90vw"
        className="absolute bottom-0 left-[6%] z-10 block h-auto w-[88%] drop-shadow-[0_30px_40px_rgb(22_34_56/0.14)]"
      />
    </figure>
  )
}
