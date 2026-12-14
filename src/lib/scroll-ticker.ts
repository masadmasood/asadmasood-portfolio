type Subscriber = () => void

const subscribers = new Set<Subscriber>()
let frame = 0
let drivenByLenis = false

function flush() {
  frame = 0
  subscribers.forEach((run) => run())
}

/** Lenis emits both smooth and native scrolls. Update before paint, not one frame later. */
export function runLenisFrame() {
  if (frame) cancelAnimationFrame(frame)
  flush()
}

export function setLenisDriver(active: boolean) {
  drivenByLenis = active
  if (!active) requestScrollFrame()
}

function onNativeScroll() {
  if (!drivenByLenis) requestScrollFrame()
}

/** Schedule a frame (no-op if one is already pending). */
export function requestScrollFrame() {
  if (!frame) frame = requestAnimationFrame(flush)
}

export function subscribeToScroll(run: Subscriber): () => void {
  if (subscribers.size === 0) {
    window.addEventListener('scroll', onNativeScroll, { passive: true })
    window.addEventListener('resize', requestScrollFrame)
  }
  subscribers.add(run)
  run()
  return () => {
    subscribers.delete(run)
    if (subscribers.size === 0) {
      window.removeEventListener('scroll', onNativeScroll)
      window.removeEventListener('resize', requestScrollFrame)
      cancelAnimationFrame(frame)
      frame = 0
    }
  }
}
