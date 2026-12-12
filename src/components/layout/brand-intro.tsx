'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { images } from '@/data/site'
import { INTRO_RELEASE_EVENT } from '@/lib/brand-intro-state'
import { lockScroll } from '@/lib/smooth-scroll'

const SIGNATURE_STROKES = [
  {
    d: 'M 82 334 C 80 290, 100 220, 120 155 S 164 40, 184 8',
    delaySeconds: 0.06,
    durationSeconds: 0.21,
  },
  {
    d: 'M 184 8 C 200 6, 222 18, 222 40 L 216 200 C 214 240, 228 262, 244 270',
    delaySeconds: 0.27,
    durationSeconds: 0.18,
  },
  {
    d: 'M 244 270 C 255 200, 270 110, 290 66 C 300 50, 325 60, 326 85 C 328 120, 300 170, 320 205 C 335 228, 355 236, 372 238',
    delaySeconds: 0.45,
    durationSeconds: 0.26,
  },
  {
    d: 'M 57 258 C 35 247, 14 225, 15 196 C 16 162, 52 140, 98 128 C 135 120, 172 124, 196 139',
    delaySeconds: 0.74,
    durationSeconds: 0.21,
  },
]

const SIGNATURE_PHASE_MS = 1200
const LOGO_FLIGHT_MS = 500
const HERO_RELEASE_DELAY_MS = 120

export default function BrandIntro() {
  const [present, setPresent] = useState(true)
  const markRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const root = document.documentElement
    if (root.dataset.intro === 'leaving') {
      root.dataset.intro = 'done'
      window.dispatchEvent(new Event(INTRO_RELEASE_EVENT))
      lockScroll(false)
    }
    if (root.dataset.intro !== 'active') {
      setPresent(false)
      return
    }

    const finish = () => {
      root.dataset.intro = 'done'
      setPresent(false)
    }

    const writing = logoRef.current
      ?.getAnimations({ subtree: true })
      .find((animation) => (animation as CSSAnimation).animationName === 'am-write')
    const now = performance.now()
    const startedAt = typeof writing?.startTime === 'number' ? writing.startTime : now
    const flightStartsAt = startedAt + SIGNATURE_PHASE_MS

    if (now >= flightStartsAt + LOGO_FLIGHT_MS) {
      finish()
      window.dispatchEvent(new Event(INTRO_RELEASE_EVENT))
      return
    }

    const timers: number[] = []
    lockScroll(true)

    const leave = () => {
      const mark = markRef.current
      const logo = logoRef.current
      const target = document.querySelector<HTMLElement>('[data-brand-logo]')
      const to = target?.getBoundingClientRect()
      const from = logo?.getBoundingClientRect()
      const targetShown = target && to && to.width > 0 && Number(getComputedStyle(target.closest('a') ?? target).opacity) > 0.5

      if (mark && from && to && targetShown) {
        const dx = to.left + to.width / 2 - (from.left + from.width / 2)
        const dy = to.top + to.height / 2 - (from.top + from.height / 2)
        mark.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${to.height / from.height})`
      } else {
        root.classList.add('intro-fade-mark')
      }

      root.dataset.intro = 'leaving'
      lockScroll(false)
      timers.push(window.setTimeout(() => window.dispatchEvent(new Event(INTRO_RELEASE_EVENT)), HERO_RELEASE_DELAY_MS))
      timers.push(window.setTimeout(finish, LOGO_FLIGHT_MS))
    }

    timers.push(window.setTimeout(leave, Math.max(0, flightStartsAt - performance.now())))

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      lockScroll(false)
    }
  }, [])

  if (!present) return null

  return (
    <div aria-hidden className="brand-intro">
      <div className="brand-intro-curtain" />
      <div className="brand-intro-stage">
        <div ref={markRef} className="brand-intro-mark">
          <svg ref={logoRef} viewBox="0 0 400 341" width={images.logo.width} height={images.logo.height} className="brand-intro-logo">
            <defs>
              <mask id="am-write-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="341">
                {SIGNATURE_STROKES.map((stroke) => (
                  <path
                    key={stroke.d}
                    d={stroke.d}
                    pathLength={1}
                    className="am-stroke"
                    style={
                      {
                        '--stroke-delay': `${stroke.delaySeconds}s`,
                        '--stroke-duration': `${stroke.durationSeconds}s`,
                      } as CSSProperties
                    }
                  />
                ))}
                <circle cx="382" cy="190" r="26" className="am-dot" />
              </mask>
            </defs>
            <image href={images.logo.src} width="400" height="341" mask="url(#am-write-mask)" />
          </svg>
        </div>
      </div>
    </div>
  )
}
