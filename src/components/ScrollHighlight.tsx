import { useEffect, useRef } from 'react'

/**
 * Paragraph whose words brighten one by one as it scrolls through the viewport, so long text
 * reads like it is being narrated. Only opacity changes, so nothing shifts or shimmers.
 */
export default function ScrollHighlight({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)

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
      // starts when the paragraph's top reaches 85% of the viewport, completes by 45%
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.4 + rect.height)))
      const lit = progress * words.length
      words.forEach((w, i) => {
        w.style.opacity = (0.22 + 0.78 * Math.min(1, Math.max(0, lit - i))).toFixed(3)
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
  }, [text])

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
