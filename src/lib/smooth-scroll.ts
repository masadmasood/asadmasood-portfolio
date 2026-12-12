import Lenis from 'lenis'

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

function documentTop(id: string): number | null {
  const element = document.getElementById(id)
  return element ? element.getBoundingClientRect().top + window.scrollY : null
}

export function scrollToTarget(target: string | number, { immediate = false } = {}): void {
  const top = typeof target === 'number' ? target : documentTop(target)
  if (top === null) return
  if (lenis) {
    lenis.scrollTo(top, { immediate, duration: SCROLL_DURATION, force: true })
    return
  }
  window.scrollTo({ top, behavior: immediate || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}

export function lockScroll(locked: boolean): void {
  if (locked) lenis?.stop()
  else lenis?.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
