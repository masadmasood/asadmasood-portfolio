import { useEffect, useRef, type ReactNode } from 'react'

/**
 * Holds a section in place once its bottom reaches the viewport, so the next section slides
 * over it like a sheet. A soft veil darkens the held section as it gets covered.
 * The following sibling must be `relative z-10` with its own background.
 */
export default function Pinned({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const veilRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const vh = window.innerHeight
      el.style.top = `${Math.min(0, vh - el.offsetHeight)}px`
      const next = el.nextElementSibling
      if (next && veilRef.current) {
        const covered = Math.min(1, Math.max(0, (vh - next.getBoundingClientRect().top) / vh))
        veilRef.current.style.opacity = (covered * 0.28).toFixed(3)
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} data-pinned className="sticky z-0">
      {children}
      <div ref={veilRef} aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
    </div>
  )
}
