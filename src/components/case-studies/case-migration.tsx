'use client'

import { useState } from 'react'
import { ChevronsLeftRight, Search } from 'lucide-react'
import type { CaseStory } from '@/types/content'
import { cn } from '@/lib/cn'

// Both illustrative views must have the same records in the same order.
const records = [
  ['10421', 'Jordan S.', 'Employment', 'Active'],
  ['10418', 'Priya N.', 'Training', 'Review'],
  ['10415', 'Marcus B.', 'Employment', 'Assigned'],
  ['10402', 'Samuel O.', 'Training', 'Active'],
]

export default function CaseMigration(
  story: Pick<Extract<CaseStory, { mode: 'migration' }>, 'title' | 'lead' | 'legacyLabel' | 'modernLabel'>,
) {
  const [position, setPosition] = useState(50)
  return (
    <section
      id="story"
      data-chapter="Comparison"
      aria-labelledby="migration-title"
      className="cs-chapter cs-section relative isolate bg-[var(--cs-deep)] text-white"
    >
      <div aria-hidden className="cs-grid-bg absolute inset-0 -z-10 opacity-[0.055]" />
      <div className="wrapper">
        <div className="grid gap-5 md:grid-cols-2 md:items-end md:gap-12">
          <div>
            <p className="cs-eyebrow cs-chapter-eyebrow text-white/70">Before &amp; after</p>
            <h2 id="migration-title" className="section-title mt-5 text-white">
              {story.title}
            </h2>
          </div>
          <p className="cs-copy text-white/80">{story.lead}</p>
        </div>
        <figure className="mt-8 md:mt-12">
          <div className="flex items-center justify-between gap-3 pb-4 text-sm font-semibold">
            {[
              [story.legacyLabel, 100],
              ['Split', 50],
              [story.modernLabel, 0],
            ].map(([label, value]) => (
              <button
                key={label}
                type="button"
                className="min-h-11 min-w-11 underline-offset-4 hover:underline aria-pressed:underline"
                aria-pressed={position === value}
                onClick={() => setPosition(Number(value))}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="relative isolate rounded-lg focus-within:ring-2 focus-within:ring-white focus-within:ring-offset-4 focus-within:ring-offset-navy">
            {[false, true].map((legacy) => (
              <div
                key={String(legacy)}
                aria-hidden
                className={cn('overflow-hidden rounded-lg text-navy', legacy ? 'absolute inset-0 bg-[#e6e5df] font-mono' : 'bg-white')}
                style={legacy ? { clipPath: `inset(0 ${100 - position}% 0 0)` } : undefined}
              >
                <div
                  className={cn(
                    'flex h-14 items-center justify-between gap-2 px-4 text-sm font-bold text-white sm:px-9 sm:text-lg',
                    legacy ? 'bg-[#44546c]' : 'bg-[#005ea2]',
                  )}
                >
                  <span>{legacy ? 'WC / SEARCH' : 'Worker Connect'}</span>
                  <span className="text-xs font-medium sm:text-sm">Coordinator</span>
                </div>
                <div className="px-3 pt-5 pb-7 sm:px-9 sm:pt-8">
                  <div
                    className={cn(
                      'flex h-11 items-center gap-3 bg-white px-3 text-sm text-slate',
                      legacy ? 'border-2 border-[#999] shadow-inner' : 'rounded-md border border-line',
                    )}
                  >
                    {legacy ? 'FIND:' : <Search size={17} />} <span>Case ID</span>
                  </div>
                  <div
                    className={cn(
                      'mt-6 text-[0.72rem] sm:text-base',
                      legacy && 'border-x border-t border-[#aaa] bg-white uppercase sm:text-sm',
                    )}
                  >
                    {[['ID', 'Name', 'Programme', 'Status'], ...records].map(([id, name, programme, status], i) => (
                      <div
                        key={id}
                        className={cn(
                          'grid grid-cols-[20%_1fr_38%] items-center border-b sm:grid-cols-[17%_33%_30%_20%]',
                          i ? 'h-14' : 'h-9 text-xs font-bold',
                          legacy
                            ? 'border-[#aaa] *:flex *:h-full *:items-center *:border-r *:border-[#aaa] *:px-1 sm:*:px-4'
                            : 'border-line',
                          legacy && i === 0 && 'bg-[#d6d6d2]',
                        )}
                      >
                        <span>{id}</span>
                        <span className={cn(!legacy && i > 0 && 'font-bold text-[#005ea2] underline')}>{name}</span>
                        <span className="max-sm:hidden! sm:pl-4">{programme}</span>
                        <span>
                          {!legacy && i ? (
                            <span className="rounded-md bg-[var(--cs-tint)] px-1.5 py-1 text-[0.7rem] font-semibold sm:px-3 sm:text-sm">
                              {status}
                            </span>
                          ) : (
                            status
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
            <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
              <div
                className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-navy shadow-[0_0_0_1px_white]"
                style={{ left: `${position}%` }}
              />
              <span
                style={{ left: `clamp(1.375rem, ${position}%, 100% - 1.375rem)` }}
                className="absolute top-[6.125rem] grid size-11 sm:top-[6.875rem] -translate-1/2 place-items-center rounded-full bg-navy text-white shadow-lg ring-2 ring-white"
              >
                <ChevronsLeftRight size={20} />
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={position}
              aria-label="Compare legacy and React case search"
              aria-valuetext={`${position}% legacy, ${100 - position}% React`}
              onChange={(e) => setPosition(Number(e.target.value))}
              className="cs-compare-input absolute inset-0 size-full cursor-ew-resize opacity-0"
            />
          </div>
          <figcaption className="mt-4 text-sm leading-relaxed text-white/70">
            Illustrative reconstruction with fictional data. The original government screens and code are confidential.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
