'use client'

import { useEffect, useRef, useState } from 'react'
import { images, site } from '@/data/site'
import { INTRO_RELEASE_EVENT } from '@/lib/brand-intro'
import { lockScroll } from '@/lib/smooth-scroll'

/** The intro holds at least this long after it first paints, so the mark finishes writing and its dot lands. */
const MIN_VISIBLE_MS = 2250
/** Never wait longer than this (after hydration) for fonts and images before handing over. */
const MAX_WAIT_MS = 4000
/** Duration of the flight into the navbar; matches `.brand-intro-mark` in globals.css. */
const FLIGHT_MS = 1050
/** The hero starts animating this long into the flight, while the curtain lifts. */
const RELEASE_DELAY_MS = 260

const pageLoaded = () =>
  new Promise<void>((resolve) => {
    if (document.readyState === 'complete') resolve()
    else window.addEventListener('load', () => resolve(), { once: true })
  })

/**
 * Brand intro: the signature mark writes itself onto an alabaster curtain inside a drawn orbit,
 * then flies into the exact position of the navbar logo as the curtain lifts. The entrance is pure
 * CSS so it plays from first paint; this component only times the hand-off.
 */
export default function BrandIntro() {
  const [present, setPresent] = useState(true)
  const markRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLImageElement>(null)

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
    const writing = logoRef.current?.getAnimations().find((animation) => (animation as CSSAnimation).animationName === 'intro-write')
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
        <div className="brand-intro-orbit">
          <svg viewBox="0 0 200 200" className="brand-intro-ring">
            <circle cx="100" cy="100" r="98" pathLength={1} className="brand-intro-ring-track" />
            <circle cx="100" cy="100" r="98" pathLength={1} className="brand-intro-ring-draw" />
          </svg>
          <span className="brand-intro-satellite">
            <span />
          </span>
          <div ref={markRef} className="brand-intro-mark">
            <div className="brand-intro-logo">
              {/* plain img: it must paint before hydration, exactly like the navbar logo */}
              <img ref={logoRef} src={images.logo.src} width={images.logo.width} height={images.logo.height} alt="" decoding="sync" />
              <span className="brand-intro-ink" />
              <span className="brand-intro-ripple" />
            </div>
          </div>
        </div>
        <div className="brand-intro-meta">
          <p className="brand-intro-name">{site.name}</p>
          <span className="brand-intro-progress">
            <span />
          </span>
          <p className="brand-intro-role">{site.title}</p>
        </div>
      </div>
    </div>
  )
}
