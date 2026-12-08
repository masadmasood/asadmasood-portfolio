import { useEffect, useRef, type RefObject } from 'react'

/**
 * Brightens the `[data-word]` children of `ref` one after another as the element scrolls
 * through the viewport. Only opacity changes, so nothing shifts or shimmers.
 */
export function useScrollLight(ref: RefObject<HTMLElement | null>, dim = 0.22, deps: unknown[] = []) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const words = [...el.querySelectorAll<HTMLElement>('[data-word]')]
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      words.forEach((w) => (w.style.opacity = '1'))
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const rect = el.getBoundingClientRect()
      // starts when the element's top reaches 85% of the viewport, completes by 45%
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.4 + rect.height)))
      const lit = progress * words.length
      words.forEach((w, i) => {
        w.style.opacity = (dim + (1 - dim) * Math.min(1, Math.max(0, lit - i))).toFixed(3)
      })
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** Paragraph whose words brighten one by one as it scrolls through, so long text reads like narration. */
export default function ScrollHighlight({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  useScrollLight(ref, 0.22, [text])

  return (
    <p ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={i} aria-hidden>
          <span data-word className="transition-opacity duration-200" style={{ opacity: 0.22 }}>
            {word}
          </span>{' '}
        </span>
      ))}
    </p>
  )
}
