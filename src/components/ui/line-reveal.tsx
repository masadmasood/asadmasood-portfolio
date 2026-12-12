'use client'

import { Fragment, useLayoutEffect, useRef, type CSSProperties, type ElementType } from 'react'
import { useInViewOnce } from '@/hooks/use-in-view-once'
import { cn } from '@/lib/cn'

type Props = {
  text: string
  as?: ElementType
  className?: string
  /** Delay before the first line, in ms. */
  delay?: number
  /** Delay between lines, in ms. */
  stagger?: number
}

/**
 * Text that rises into view line by line. Words are measured after layout (and again on resize or
 * font load) to find where each line wraps; every word on a line shares that line's delay.
 */
export default function LineReveal({ text, as: Tag = 'p', className, delay = 0, stagger = 90 }: Props) {
  const [ref, inView] = useInViewOnce<HTMLElement>()
  const masks = useRef<Array<HTMLSpanElement | null>>([])
  const words = text.split(' ')

  useLayoutEffect(() => {
    const assignLines = () => {
      let line = -1
      let lastTop = -Infinity
      for (const mask of masks.current) {
        if (!mask) continue
        if (mask.offsetTop > lastTop + 2) {
          line += 1
          lastTop = mask.offsetTop
        }
        mask.style.setProperty('--line', String(line))
      }
    }
    assignLines()
    const element = ref.current
    const observer = new ResizeObserver(assignLines)
    if (element) observer.observe(element)
    void document.fonts?.ready.then(assignLines)
    return () => observer.disconnect()
  }, [ref, text])

  return (
    <Tag
      ref={ref}
      className={cn('line-reveal', inView && 'is-line-shown', className)}
      style={{ '--line-delay': `${delay}ms`, '--line-stagger': `${stagger}ms` } as CSSProperties}
    >
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            ref={(element) => {
              masks.current[index] = element
            }}
            className="line-mask"
          >
            <span className="line-word">{word}</span>
          </span>
          {index < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}
