import { useEffect, useRef, useState } from 'react'

type Props = {
  text: string
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  delay?: number
  /** Animate on mount instead of when scrolled into view. */
  onMount?: boolean
  /** When animating on mount, wait until this is true. */
  play?: boolean
  id?: string
}

/** Headline whose words rise into place from behind a mask, one after another. */
export default function SplitText({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  onMount = false,
  play = true,
  id,
}: Props) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    if (onMount) {
      if (!play) return
      const t = window.setTimeout(() => setShown(true), 30)
      return () => window.clearTimeout(t)
    }
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0, rootMargin: '0px 0px -4% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [onMount, play])

  const words = text.split(' ')
  return (
    <Tag ref={ref} id={id} aria-label={text} className={`${className} ${shown ? 'is-split-shown' : ''}`}>
      {words.map((word, i) => (
        <span key={i} aria-hidden>
          <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top">
            <span className="split-word" style={{ transitionDelay: `${delay + i * 45}ms` }}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  )
}
