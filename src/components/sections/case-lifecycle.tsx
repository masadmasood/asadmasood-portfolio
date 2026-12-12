'use client'

import { useState } from 'react'
import { Check, Lock, RotateCcw } from 'lucide-react'
import type { Project } from '@/types/content'
import { cn } from '@/lib/cn'

const BADGES = [
  { label: 'Draft', className: 'bg-[#eef0f4] text-[#3b4252]' },
  { label: 'Pending', className: 'bg-[#fff4e5] text-[#b25e09]' },
  { label: 'Revision', className: 'bg-[#fde8ea] text-[#c21d33]' },
  { label: 'Approved', className: 'bg-[#e7f6ec] text-[#167a3e]' },
]

const STATIC_ROWS = [
  { name: 'Liam Johnson', hours: '40.5', badge: 3 },
  { name: 'Olivia Brown', hours: '37.5', badge: 1 },
]

/** Timesheet story: push one timesheet through the real approval lifecycle and watch every view respond. */
export default function CaseLifecycle({ project }: { project: Project }) {
  const { story } = project.identity
  const steps = project.caseStudy.flow.steps
  const [current, setCurrent] = useState(0)
  const [visited, setVisited] = useState<number[]>([0])
  const reach = Math.max(...visited)
  const [log, setLog] = useState<string[]>(['Emma started a timesheet for 21 – 27 Apr'])
  if (story.mode !== 'lifecycle') return null

  const actions = story.actions.filter((action) => action.from === current)
  const approved = current === steps.length - 1
  const badge = BADGES[current] ?? BADGES[0]!

  const run = (to: number, entry: string) => {
    setCurrent(to)
    setVisited((value) => (value.includes(to) ? value : [...value, to]))
    setLog((value) => [entry, ...value])
  }
  const reset = () => {
    setCurrent(0)
    setVisited([0])
    setLog(['Emma started a timesheet for 21 – 27 Apr'])
  }

  return (
    <section aria-labelledby="lifecycle-title" id="story" data-chapter="Workflow" className="cs-chapter relative overflow-hidden bg-white section-padding">
      <div aria-hidden className="cs-table-bg absolute inset-x-0 top-0 h-[60%] opacity-60" />
      <div className="wrapper relative">
        <div className="max-w-[40rem]">
          <p className="cs-eyebrow cs-chapter-eyebrow">Interactive Workflow</p>
          <h2 id="lifecycle-title" className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em] text-[#111]">
            {story.title}
          </h2>
          <p className="t-lead mt-5 text-slate">{story.lead}</p>
        </div>

        {/* status track */}
        <ol className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {steps.map((step, index) => {
            const isCurrent = index === current
            const seen = visited.includes(index)
            return (
              <li key={step.title} className="relative">
                {/* track halves meet between nodes (bridging the grid gap) and fill red up to the furthest step reached */}
                <span aria-hidden className="absolute -left-2 -right-2 top-[1.0625rem] hidden h-[2px] sm:flex">
                  {(['in', 'out'] as const).map((half) => {
                    const hidden = (half === 'in' && index === 0) || (half === 'out' && index === steps.length - 1)
                    const filled = half === 'in' ? index <= reach : index < reach
                    return (
                      <span key={half} className={cn('h-full flex-1 overflow-hidden', hidden ? 'bg-transparent' : 'bg-[#ececec]')}>
                        {!hidden && (
                          <span
                            className={cn(
                              'block h-full origin-left bg-[var(--cs-accent)] transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]',
                              filled ? 'scale-x-100' : 'scale-x-0',
                            )}
                            style={{ transitionDelay: filled && half === 'in' ? '250ms' : '0ms' }}
                          />
                        )}
                      </span>
                    )
                  })}
                </span>
                <div className="relative flex flex-col items-center text-center">
                  <span
                    className={cn(
                      'relative grid size-9 place-items-center rounded-full border-2 text-[0.8125rem] font-bold transition-[background-color,border-color,color,scale] duration-500',
                      isCurrent
                        ? 'scale-110 border-[var(--cs-accent)] bg-[var(--cs-accent)] text-white'
                        : seen
                          ? 'border-[var(--cs-accent)] bg-white text-[var(--cs-accent)]'
                          : 'border-[#ddd] bg-white text-[#aaa]',
                    )}
                  >
                    {isCurrent && <span aria-hidden className="cs-pulse absolute inset-0 rounded-full" />}
                    {seen && !isCurrent ? <Check size={15} strokeWidth={3} /> : index + 1}
                  </span>
                  <span
                    className={cn('mt-3 text-[1rem] font-bold transition-colors duration-300', isCurrent ? 'text-[#111]' : 'text-[#999]')}
                  >
                    {step.title}
                  </span>
                  <span className="mt-1 max-w-[14rem] text-[0.8125rem] leading-snug text-muted">{step.detail}</span>
                </div>
              </li>
            )
          })}
        </ol>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-muted">{approved ? 'Done' : 'Next action'}</p>
            <div className="mt-4 flex flex-col gap-3">
              {actions.map((action, index) => (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => run(action.to, action.log)}
                  className={cn(
                    'rounded-xl px-5 py-3.5 text-left text-[1rem] font-semibold transition-[background-color,color,box-shadow,scale] duration-200 active:scale-[0.98]',
                    index === 0
                      ? 'bg-[var(--cs-accent)] text-white shadow-[0_12px_24px_-12px_var(--cs-accent)] hover:brightness-110'
                      : 'bg-white text-[#111] shadow-[inset_0_0_0_1.5px_#e2e2e2] hover:shadow-[inset_0_0_0_1.5px_#111]',
                  )}
                >
                  {action.label}
                </button>
              ))}
              {approved && (
                <button
                  type="button"
                  onClick={reset}
                  className="flex items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-[1rem] font-semibold text-[#111] shadow-[inset_0_0_0_1.5px_#e2e2e2] transition-shadow duration-200 hover:shadow-[inset_0_0_0_1.5px_#111]"
                >
                  <RotateCcw size={16} /> Run it again
                </button>
              )}
            </div>
          </div>

          <div className="font-[family-name:var(--font-poppins)] lg:col-span-8">
            <div className="overflow-hidden rounded-2xl bg-white shadow-[0_0_0_1px_#ececec,0_30px_60px_-36px_rgb(0_0_0/0.35)]">
              <div className="flex items-center justify-between bg-[var(--cs-accent)] px-5 py-3 text-[0.8125rem] font-semibold text-white">
                Approvals · Week of 21 Apr
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[0.75rem]">{current === 1 ? '1 waiting' : 'Queue clear'}</span>
              </div>
              <table className="w-full text-left text-[0.8125rem]">
                <thead className="bg-[#fafafa] text-[0.6875rem] uppercase tracking-[0.06em] text-[#888]">
                  <tr>
                    <th className="px-5 py-2.5 font-semibold">Employee</th>
                    <th className="py-2.5 font-semibold">Hours</th>
                    <th className="py-2.5 pr-5 text-right font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr key={current} className="cs-row-flash border-t border-[#f1f1f1]">
                    <td className="px-5 py-3 font-medium text-[#111]">Emma Martinez</td>
                    <td className="py-3 tabular-nums text-[#333]">37.5</td>
                    <td className="py-3 pr-5 text-right">
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold',
                          badge.className,
                        )}
                      >
                        {approved && <Lock size={11} strokeWidth={2.5} />}
                        {badge.label}
                      </span>
                    </td>
                  </tr>
                  {STATIC_ROWS.map((row) => (
                    <tr key={row.name} className="border-t border-[#f1f1f1] text-[#777]">
                      <td className="px-5 py-3">{row.name}</td>
                      <td className="py-3 tabular-nums">{row.hours}</td>
                      <td className="py-3 pr-5 text-right">
                        <span className={cn('rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold', BADGES[row.badge]?.className)}>
                          {BADGES[row.badge]?.label}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="border-t border-[#ececec] bg-[#fafafa] px-5 py-4">
                <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-[#888]">Audit trail</p>
                <ul className="mt-2.5 max-h-[9.5rem] space-y-2 overflow-hidden" aria-live="polite">
                  {log.map((entry, index) => (
                    <li
                      key={`${log.length - index}-${entry}`}
                      className={cn('flex items-start gap-2.5 text-[0.8125rem]', index === 0 ? 'cs-log-in text-[#111]' : 'text-[#888]')}
                    >
                      <span
                        className={cn('mt-[0.45rem] size-1.5 shrink-0 rounded-full', index === 0 ? 'bg-[var(--cs-accent)]' : 'bg-[#ccc]')}
                      />
                      {entry}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
