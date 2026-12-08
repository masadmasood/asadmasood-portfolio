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
  if (lenis) {
    const el = typeof target === 'string' ? document.getElementById(target) : null
    lenis.scrollTo(el ?? (typeof target === 'number' ? target : 0), { immediate, duration: 1.4 })
    return
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'instant' : 'smooth' })
  } else {
    document.getElementById(target)?.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth' })
  }
}

/** Freeze page scrolling (e.g. while a full-screen menu is open). */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop()
  else lenis?.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
