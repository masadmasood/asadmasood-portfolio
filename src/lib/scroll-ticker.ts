/**
 * One shared scroll/resize listener for the whole page. Subscribers run together inside a
 * single animation frame, so every scroll-driven effect reads and writes in the same pass
 * instead of each component attaching its own listeners.
 */
type Subscriber = () => void

const subscribers = new Set<Subscriber>()
let frame = 0

function flush() {
  frame = 0
  subscribers.forEach((run) => run())
}

/** Schedule a frame (no-op if one is already pending). */
export function requestScrollFrame() {
  if (!frame) frame = requestAnimationFrame(flush)
}

export function subscribeToScroll(run: Subscriber): () => void {
  if (subscribers.size === 0) {
    window.addEventListener('scroll', requestScrollFrame, { passive: true })
    window.addEventListener('resize', requestScrollFrame)
  }
  subscribers.add(run)
  run()
  return () => {
    subscribers.delete(run)
    if (subscribers.size === 0) {
      window.removeEventListener('scroll', requestScrollFrame)
      window.removeEventListener('resize', requestScrollFrame)
      cancelAnimationFrame(frame)
      frame = 0
    }
  }
}
