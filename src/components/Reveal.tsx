import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

type Props = {
  children: ReactNode
  delay?: number
  className?: string
  style?: CSSProperties
  /** Open the content from a smaller window instead of fading it in. */
  mask?: boolean
}

/** Fades and lifts its content into place the first time it scrolls into view. */
export default function Reveal({ children, delay = 0, className = '', style, mask = false }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      // fire as soon as the element peeks in, so it is fully shown shortly after entering
      { threshold: 0, rootMargin: '0px 0px -4% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal ${mask ? 'reveal-mask' : ''} ${shown ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </div>
  )
}
