'use client'

import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { exampleMatches } from '@/data/projects'

export default function CaseMatches({ matches }: { matches: typeof exampleMatches }) {
  const [selected, setSelected] = useState(0)
  const match = matches[selected]!
  return (
    <figure>
      <figcaption className="mb-3 text-sm font-medium text-slate">Select a degree to explore Ayesha’s example report.</figcaption>
      <ol className="divide-y divide-line border-y border-line text-navy">
        {matches.map(({ name, score }, i) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={selected === i}
              aria-controls="match-question"
              className="group grid w-full grid-cols-[1rem_1fr_auto] items-center gap-x-3 gap-y-2 py-4 text-left font-bold"
              onClick={() => setSelected(i)}
            >
              <span
                className={cn(
                  'grid size-4 place-items-center rounded-full border transition-colors',
                  selected === i ? 'border-navy bg-navy' : 'border-muted group-hover:border-navy',
                )}
              >
                <span className="size-1.5 rounded-full bg-white" />
              </span>
              <span className="leading-tight">{name}</span>
              <span className="text-xl leading-none tracking-tight tabular-nums md:text-2xl">{score}%</span>
              <span className="col-span-2 col-start-2 h-1.5 overflow-hidden rounded-full bg-navy/10">
                <span
                  className={cn(
                    'block h-full rounded-full transition-colors',
                    selected === i ? 'bg-navy' : 'bg-accent-soft group-hover:bg-muted',
                  )}
                  style={{ width: `${score}%` }}
                />
              </span>
            </button>
          </li>
        ))}
      </ol>
      <div id="match-question" aria-live="polite" aria-atomic="true" className="mt-6 text-navy">
        <div className="flex items-center gap-2 text-sm font-bold">
          <MessageCircle size={18} aria-hidden />
          {match.interest}
        </div>
        <blockquote className="mt-2 min-h-[4.2em] text-xl leading-[1.4] font-medium tracking-tight lg:text-2xl">
          “{match.question}”
        </blockquote>
      </div>
    </figure>
  )
}
