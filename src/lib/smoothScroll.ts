import Lenis from 'lenis'

let lenis: Lenis | null = null

/** Start Lenis smooth scrolling (skipped when the user prefers reduced motion). */
export function startSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  lenis = new Lenis({ lerp: 0.12, smoothWheel: true, anchors: true })
  let raf = 0
  const loop = (time: number) => {
    lenis?.raf(time)
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
  }
}

/** Scroll to an element id or the top, smoothly when Lenis is running. */
export function scrollToTarget(target: string | number, immediate = false) {
  const top = typeof target === 'number' ? target : naturalTop(target)
  if (top === null) return
  if (lenis) {
    lenis.scrollTo(top, { immediate, duration: 1.4 })
    return
  }
  window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' })
}

/**
 * Document position of a section. A pinned (sticky) section reports its held position while
 * covered, so derive it from the section that follows it instead.
 */
function naturalTop(id: string): number | null {
  const el = document.getElementById(id)
  if (!el) return null
  const pinned = el.closest<HTMLElement>('[data-pinned]')
  const next = pinned?.nextElementSibling
  if (pinned && next) {
    return next.getBoundingClientRect().top + window.scrollY - pinned.offsetHeight
  }
  return el.getBoundingClientRect().top + window.scrollY
}

/** Freeze page scrolling (e.g. while a full-screen menu is open). */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop()
  else lenis?.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
