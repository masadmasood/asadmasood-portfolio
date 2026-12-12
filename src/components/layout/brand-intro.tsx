'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { images } from '@/data/site'
import { INTRO_RELEASE_EVENT } from '@/lib/brand-intro'
import { lockScroll } from '@/lib/smooth-scroll'

/**
 * Pen strokes of the AM signature in writing order (400 x 341 logo space): the A's left leg up to
 * the apex, over and down the shared upright, up the M's diagonal and over its hump into the tail,
 * then the looping crossbar swash. Each reveals the original logo through a pen-width mask.
 */
const STROKES = [
  { d: 'M 82 334 C 80 290, 100 220, 120 155 S 164 40, 184 8', start: 0.16, duration: 0.38 },
  { d: 'M 184 8 C 200 6, 222 18, 222 40 L 216 200 C 214 240, 228 262, 244 270', start: 0.54, duration: 0.35 },
  {
    d: 'M 244 270 C 255 200, 270 110, 290 66 C 300 50, 325 60, 326 85 C 328 120, 300 170, 320 205 C 335 228, 355 236, 372 238',
    start: 0.89,
    duration: 0.5,
  },
  { d: 'M 57 258 C 35 247, 14 225, 15 196 C 16 162, 52 140, 98 128 C 135 120, 172 124, 196 139', start: 1.47, duration: 0.4 },
]

/** The intro holds this long after it first paints: the signature is written, the dot lands, a short pause. */
const MIN_VISIBLE_MS = 2500
/** Never wait longer than this (after hydration) for fonts and images before handing over. */
const MAX_WAIT_MS = 4000
/** Duration of the flight into the navbar; matches `.brand-intro-mark` in globals.css. */
const FLIGHT_MS = 1000
/** The hero starts animating this long into the flight, while the curtain lifts. */
const RELEASE_DELAY_MS = 260

const pageLoaded = () =>
  new Promise<void>((resolve) => {
    if (document.readyState === 'complete') resolve()
    else window.addEventListener('load', () => resolve(), { once: true })
  })

/**
 * Brand intro: the AM signature is handwritten onto an alabaster curtain, stroke by stroke, then
 * glides into the exact position of the navbar logo as the curtain lifts. The writing is pure CSS so
 * it plays from first paint; this component only times the hand-off.
 */
export default function BrandIntro() {
  const [present, setPresent] = useState(true)
  const markRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const root = document.documentElement
    if (root.dataset.intro === 'leaving') {
      // an effect re-run (e.g. Strict Mode) interrupted the flight: settle immediately
      root.dataset.intro = 'done'
      window.dispatchEvent(new Event(INTRO_RELEASE_EVENT))
      lockScroll(false)
    }
    if (root.dataset.intro !== 'active') {
      setPresent(false)
      return
    }

    const timers: number[] = []
    let cancelled = false
    lockScroll(true)

    const finish = () => {
      root.dataset.intro = 'done'
      lockScroll(false)
      setPresent(false)
    }

    const leave = () => {
      if (cancelled) return
      const mark = markRef.current
      const logo = logoRef.current
      const target = document.querySelector<HTMLElement>('[data-brand-logo]')
      const to = target?.getBoundingClientRect()
      const from = logo?.getBoundingClientRect()
      const targetShown = target && to && to.width > 0 && Number(getComputedStyle(target.closest('a') ?? target).opacity) > 0.5

      if (mark && from && to && targetShown) {
        // FLIP: land the mark centre-on-centre with the navbar logo, at the navbar logo's size
        const dx = to.left + to.width / 2 - (from.left + from.width / 2)
        const dy = to.top + to.height / 2 - (from.top + from.height / 2)
        mark.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${to.height / from.height})`
      } else {
        root.classList.add('intro-fade-mark')
      }

      root.dataset.intro = 'leaving'
      timers.push(window.setTimeout(() => window.dispatchEvent(new Event(INTRO_RELEASE_EVENT)), RELEASE_DELAY_MS))
      timers.push(window.setTimeout(finish, FLIGHT_MS))
    }

    // the CSS entrance may have started long before hydration; time the hold from its real start
    const writing = logoRef.current
      ?.getAnimations({ subtree: true })
      .find((animation) => (animation as CSSAnimation).animationName === 'am-write')
    const startedAt = typeof writing?.startTime === 'number' ? writing.startTime : performance.now()

    const timeout = new Promise<void>((resolve) => timers.push(window.setTimeout(resolve, MAX_WAIT_MS)))
    void Promise.race([Promise.all([document.fonts.ready, pageLoaded()]), timeout]).then(() => {
      timers.push(window.setTimeout(leave, Math.max(0, startedAt + MIN_VISIBLE_MS - performance.now())))
    })

    // only cancel pending work: a re-run picks the intro up from its current state
    return () => {
      cancelled = true
      timers.forEach((timer) => window.clearTimeout(timer))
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
                {STROKES.map((stroke) => (
                  <path
                    key={stroke.d}
                    d={stroke.d}
                    pathLength={1}
                    className="am-stroke"
                    style={{ '--t': `${stroke.start}s`, '--d': `${stroke.duration}s` } as CSSProperties}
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
