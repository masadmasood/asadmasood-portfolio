'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/cn'

const total = 2400
const visible = 5
const buffer = 4

/** A small, movable slice of a sample report, with dimmed neighbours for context. */
export default function CaseWindow() {
  const [start, setStart] = useState(1046)
  const end = start + visible - 1
  const last = total - visible + 1
  const range = `Rows ${start}–${end} of ${total}`
  const button = 'grid size-11 shrink-0 place-items-center rounded-full border border-white/40 hover:bg-white/10 disabled:opacity-30'
  return (
    <figure className="mx-auto w-full max-w-[30rem]">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 pb-4 text-sm text-white/75">
        <span>Sample report</span>
        <span className="font-bold text-white tabular-nums" aria-live="polite">
          {range}
        </span>
      </figcaption>
      <div aria-hidden className="relative grid border-y border-white/20 py-2 font-mono text-xs tabular-nums">
        {Array.from({ length: visible + buffer * 2 }, (_, i) => {
          const n = start + i - buffer
          const rendered = n >= start && n <= end
          return (
            <div
              key={n}
              className={cn(
                'grid h-7 grid-cols-[2rem_1fr_3.5rem_4rem] items-center gap-2 px-3 sm:gap-5 sm:px-5',
                n < 1 || n > total ? 'invisible' : !rendered && 'opacity-30',
              )}
            >
              <span>{n}</span>
              <span className="h-1.5 rounded-sm bg-white/65" style={{ width: `${50 + ((n * 13) % 46)}%` }} />
              <span className="text-right">{(35 + ((n * 3) % 11) * 0.5).toFixed(1)} h</span>
              <span className="text-right">{n % 4 === 0 ? 'Review' : 'Approved'}</span>
            </div>
          )
        })}
        <div
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 rounded-md border border-rose-300 bg-rose-300/10"
          style={{ height: `${visible * 1.75}rem` }}
        />
      </div>
      <div className="mt-5 flex items-center gap-4">
        <button
          type="button"
          className={button}
          disabled={start === 1}
          onClick={() => setStart(Math.max(1, start - visible))}
          aria-label="Previous five rows"
        >
          <ChevronUp size={18} />
        </button>
        <input
          className="h-10 w-full min-w-0 cursor-pointer accent-rose-300"
          type="range"
          aria-label="Move the report window"
          aria-valuetext={range}
          min={1}
          max={last}
          value={start}
          onChange={(e) => setStart(e.target.valueAsNumber)}
        />
        <button
          type="button"
          className={button}
          disabled={start === last}
          onClick={() => setStart(Math.min(last, start + visible))}
          aria-label="Next five rows"
        >
          <ChevronDown size={18} />
        </button>
      </div>
      <p className="mt-3 text-center text-sm text-white/75">
        Move the slider. Only the five highlighted rows need to render in this example.
      </p>
    </figure>
  )
}
