import { useRef } from 'react'
import { useScrollLight } from './ScrollHighlight'

const items = ['Product Thinking', 'Interface Design', 'Full Stack Engineering', 'AI Integration', 'Reliable Delivery']

/**
 * Closing statement of the process: capabilities set large in an editorial serif, each one
 * lighting up as it scrolls into place.
 */
export default function CapabilityBand() {
  const ref = useRef<HTMLParagraphElement>(null)
  useScrollLight(ref, 0.18)

  return (
    <p
      ref={ref}
      aria-label={items.join(', ')}
      className="mx-auto mt-28 max-w-[62rem] text-balance text-center font-serif-display text-[clamp(2.5rem,6vw,5.25rem)] italic leading-[1.12] tracking-[-0.02em] text-navy md:mt-40"
    >
      {items.map((item, i) => (
        <span key={item} aria-hidden>
          <span data-word className="transition-opacity duration-200" style={{ opacity: 0.18 }}>
            {item}
          </span>
          {i < items.length - 1 && (
            <span className="mx-[0.35em] inline-block size-[0.14em] -translate-y-[0.22em] rounded-full bg-detail align-middle" />
          )}{' '}
        </span>
      ))}
    </p>
  )
}
