'use client'

import { useRef } from 'react'
import { useScrollLight } from '@/hooks/use-scroll-light'

const DIM = 0.22

/** Paragraph whose words brighten one by one as it scrolls into view, like narration. */
export default function ScrollHighlight({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  useScrollLight(ref, DIM)

  return (
    <p ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((word, index) => (
        <span key={`${word}-${index}`} aria-hidden>
          <span data-word className="transition-opacity duration-200" style={{ opacity: DIM }}>
            {word}
          </span>{' '}
        </span>
      ))}
    </p>
  )
}
