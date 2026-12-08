import Lenis from 'lenis'

/**
 * Lenis smooth scrolling. A single instance is shared by the app; it is skipped entirely
 * for people who prefer reduced motion, in which case native scrolling is used.
 */
let lenis: Lenis | null = null

const SCROLL_DURATION = 1.2

export function startSmoothScroll(): () => void {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  const instance = new Lenis({ lerp: 0.12, smoothWheel: true, anchors: true })
  lenis = instance
  let frame = 0
  const loop = (time: number) => {
    instance.raf(time)
    frame = requestAnimationFrame(loop)
  }
  frame = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(frame)
    instance.destroy()
    lenis = null
  }
}

/** Document position of an element id, or null if it is not on the page. */
function documentTop(id: string): number | null {
  const element = document.getElementById(id)
  return element ? element.getBoundingClientRect().top + window.scrollY : null
}

/** Scroll to an element id or a pixel offset — smoothly when Lenis is running. */
export function scrollToTarget(target: string | number, { immediate = false } = {}): void {
  const top = typeof target === 'number' ? target : documentTop(target)
  if (top === null) return
  if (lenis) {
    // force: run even if a previous scroll is mid-flight, so repeated clicks never stall
    lenis.scrollTo(top, { immediate, duration: SCROLL_DURATION, force: true })
    return
  }
  window.scrollTo({ top, behavior: immediate ? 'instant' : 'smooth' })
}

/** Freeze page scrolling, e.g. while the full-screen mobile menu is open. */
export function lockScroll(locked: boolean): void {
  if (locked) lenis?.stop()
  else lenis?.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
