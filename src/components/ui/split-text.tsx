'use client'

import { useEffect, useState } from 'react'
import { useInViewOnce } from '@/hooks/use-in-view-once'
import { whenIntroReleased } from '@/lib/brand-intro'
import { cn } from '@/lib/cn'

type Props = {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  delay?: number
  /** Animate as soon as the page loads instead of when scrolled into view. */
  onMount?: boolean
  id?: string
}

const WORD_STAGGER_MS = 45

/** Headline whose words rise into place from behind a mask, one after another. */
export default function SplitText({ text, as: Tag = 'h2', className, delay = 0, onMount = false, id }: Props) {
  const [ref, inView] = useInViewOnce<HTMLHeadingElement>()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (!onMount) return
    let timer = 0
    // above-the-fold headlines wait for the brand intro to hand the page over
    const stopWaiting = whenIntroReleased(() => {
      timer = window.setTimeout(() => setMounted(true), 30)
    })
    return () => {
      stopWaiting()
      window.clearTimeout(timer)
    }
  }, [onMount])

  const shown = onMount ? mounted : inView
  const words = text.split(' ')

  return (
    <Tag ref={ref} id={id} aria-label={text} className={cn(className, shown && 'is-split-shown')}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden>
          <span className="split-mask">
            <span className="split-word" style={{ transitionDelay: `${delay + index * WORD_STAGGER_MS}ms` }}>
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  )
}
