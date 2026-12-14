'use client'

import { useState } from 'react'
import { ArrowRight, Check, Clock3, RotateCcw } from 'lucide-react'
import type { CaseStory } from '@/types/content'
import { cn } from '@/lib/cn'

export default function CaseLifecycle(story: Pick<Extract<CaseStory, { mode: 'lifecycle' }>, 'title' | 'lead' | 'steps' | 'actions'>) {
  const [history, setHistory] = useState<typeof story.actions>([])
  const current = history.at(-1)?.to ?? 0
  const approved = current === 3
  const step = story.steps[current]!
  const actions = story.actions.filter((action) => action.from === current)
  const log = [...history.map((action) => action.log).reverse(), 'Emma started a timesheet for 21–27 April']
  return (
    <section
      aria-labelledby="lifecycle-title"
      id="story"
      data-chapter="Workflow"
      className="cs-chapter cs-section relative isolate bg-surface"
    >
      <div aria-hidden className="cs-table-bg absolute inset-0 -z-10 opacity-65" />
      <div className="wrapper grid items-start gap-9 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <p className="cs-eyebrow cs-chapter-eyebrow">Interactive workflow</p>
          <h2 id="lifecycle-title" className="section-title mt-5">
            {story.title}
          </h2>
          <p className="cs-copy mt-5 max-w-[38rem]">{story.lead}</p>
          <p className="mt-5 text-sm text-muted">Illustrative workflow with fictional employee data.</p>
        </div>
        <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-white font-[family-name:var(--font-poppins)] text-navy shadow-[0_16px_48px_-30px_#16223845]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-canvas px-5 py-4 text-sm font-bold sm:px-8">
            <span className="flex items-center gap-2">
              <Clock3 size={17} aria-hidden />
              21–27 April
            </span>
            <span className="font-medium text-slate">37.5 hours</span>
          </div>
          <div className="p-5 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-bold tracking-tight sm:text-2xl">Emma Martinez</h3>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold',
                  ['bg-stone text-slate', 'bg-amber-50 text-amber-900', 'bg-rose-50 text-rose-800', 'bg-emerald-50 text-emerald-800'][
                    current
                  ],
                )}
              >
                {approved && <Check size={15} aria-hidden />}
                {step.title}
              </span>
            </div>
            <p className="mt-2 text-base leading-relaxed text-slate">{step.detail}</p>
            <dl className="mt-5 grid grid-cols-5 divide-x divide-line border-y border-line py-3 text-center text-sm tabular-nums">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) => (
                <div key={day}>
                  <dt className="text-xs font-medium text-muted">{day}</dt>
                  <dd className={cn('mt-1 font-bold', i === 2 && !approved && 'text-[var(--cs-accent)]')}>{i === 2 ? '5.5' : '8'} h</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              {actions.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => setHistory([...history, action])}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors max-sm:flex-auto',
                    action.to === 2 ? 'border border-line hover:border-navy' : 'bg-[var(--cs-accent)] text-white hover:bg-navy',
                  )}
                >
                  {action.label}
                  <ArrowRight size={16} aria-hidden />
                </button>
              ))}
              {approved && (
                <button
                  type="button"
                  onClick={() => setHistory([])}
                  className="flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white hover:bg-accent"
                >
                  <RotateCcw size={16} aria-hidden />
                  Run it again
                </button>
              )}
            </div>
            <div className="mt-6 border-t border-line pt-5">
              <h4 className="meta-label">Activity · newest first</h4>
              <ol className="mt-3 space-y-2.5" aria-live="polite" aria-relevant="additions">
                {log.map((entry, i) => (
                  <li
                    key={log.length - i}
                    className={cn('flex items-baseline gap-3 text-sm leading-relaxed', i === 0 ? 'cs-log-in font-bold' : 'text-slate')}
                  >
                    <span aria-hidden className={cn('size-2 shrink-0 rounded-full', i === 0 ? 'bg-[var(--cs-accent)]' : 'bg-line')} />
                    {entry}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
