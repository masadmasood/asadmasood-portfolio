import { Check, ChevronLeft, ChevronRight, TriangleAlert } from 'lucide-react'
import { cn } from '@/lib/cn'
import StatusBadge from './status-badge'
import TimesheetSidebar from './timesheet-sidebar'

// Illustrative placeholder content: projects and hours are invented (client work is under NDA).
const DAYS = ['Mon 21', 'Tue 22', 'Wed 23', 'Thu 24', 'Fri 25']
const ENTRIES = [
  { project: 'Client Portal', task: 'Frontend development', hours: [6, 6.5, 4, 7, 6] },
  { project: 'Internal Tools', task: 'Code review', hours: [1, 1, 1, 1, 1.5] },
  { project: 'Reporting Module', task: 'API integration', hours: [1, 1, 1, 1, 0] },
  { project: 'Team', task: 'Planning and stand-ups', hours: [0, 0, 0, 0, 1] },
]
const LIFECYCLE = ['Draft', 'Submitted', 'Reviewed', 'Approved']

const totalFor = (day: number) => ENTRIES.reduce((sum, entry) => sum + (entry.hours[day] ?? 0), 0)

/** Employee weekly entry with validation before submission. */
export default function TimesheetDetail() {
  const weekTotal = DAYS.reduce((sum, _, index) => sum + totalFor(index), 0)
  return (
    <div className="flex h-full bg-[#f5f6f8] font-sans text-[#162238]">
      <TimesheetSidebar active={1} />
      <div className="flex-1 px-9 pt-7">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-[26px] font-bold tracking-[-0.025em]">My timesheet</h1>
            <StatusBadge tone="slate" label="Draft" />
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 items-center gap-3 rounded-full bg-white px-3 text-[13.5px] font-semibold shadow-[0_0_0_1px_#e7e9ee]">
              <ChevronLeft size={16} /> 21 – 25 April 2025 <ChevronRight size={16} />
            </span>
            <span className="flex h-10 items-center rounded-full bg-[#162238] px-5 text-[13.5px] font-semibold text-white">
              Submit for approval
            </span>
          </div>
        </header>

        <div className="mt-5 flex items-center gap-3 rounded-[12px] bg-[#fbf1dc] px-4 py-3 text-[13px] font-medium text-[#7a5410]">
          <TriangleAlert size={16} />
          Wednesday is 2 hours below the 8-hour policy. Add a note before submitting.
        </div>

        <section className="mt-5 overflow-hidden rounded-[16px] bg-white shadow-[0_0_0_1px_#eceef2]">
          <div className="grid grid-cols-[1.6fr_repeat(5,1fr)_0.9fr] bg-[#f8f9fb] px-5 py-3 text-[12px] font-bold uppercase tracking-[0.06em] text-[#98a0ad]">
            <span>Project &amp; task</span>
            {DAYS.map((day) => (
              <span key={day} className="text-center">
                {day}
              </span>
            ))}
            <span className="text-right">Total</span>
          </div>
          {ENTRIES.map((entry) => (
            <div key={entry.task} className="grid grid-cols-[1.6fr_repeat(5,1fr)_0.9fr] items-center border-t border-[#f1f2f5] px-5 py-3">
              <span className="leading-tight">
                <span className="block text-[14px] font-semibold">{entry.project}</span>
                <span className="block text-[12px] text-[#68707f]">{entry.task}</span>
              </span>
              {entry.hours.map((hours, index) => (
                <span key={index} className="flex justify-center">
                  <span className="grid h-9 w-[64px] place-items-center rounded-[9px] text-[14px] font-medium tabular-nums shadow-[0_0_0_1px_#e4e7ec]">
                    {hours ? hours.toFixed(1) : '–'}
                  </span>
                </span>
              ))}
              <span className="text-right text-[14px] font-bold tabular-nums">{entry.hours.reduce((a, b) => a + b, 0).toFixed(1)}</span>
            </div>
          ))}
          <div className="grid grid-cols-[1.6fr_repeat(5,1fr)_0.9fr] items-center border-t border-[#e7e9ee] bg-[#f8f9fb] px-5 py-3.5 text-[14px] font-bold tabular-nums">
            <span>Daily total</span>
            {DAYS.map((day, index) => (
              <span key={day} className={cn('text-center', totalFor(index) < 8 && 'text-[#b4372c]')}>
                {totalFor(index).toFixed(1)}
              </span>
            ))}
            <span className="text-right">{weekTotal.toFixed(1)}</span>
          </div>
        </section>

        <div className="mt-5 grid grid-cols-2 gap-5">
          <section className="rounded-[16px] bg-white p-5 shadow-[0_0_0_1px_#eceef2]">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#98a0ad]">Approval lifecycle</p>
            <ol className="mt-4 flex items-center">
              {LIFECYCLE.map((step, index) => (
                <li key={step} className="flex flex-1 items-center last:flex-none">
                  <span className="flex flex-col items-center gap-1.5">
                    <span
                      className={cn(
                        'grid size-7 place-items-center rounded-full text-[12px] font-bold',
                        index === 0 ? 'bg-[#162238] text-white' : 'bg-[#eef0f3] text-[#98a0ad]',
                      )}
                    >
                      {index === 0 ? <Check size={14} strokeWidth={2.6} /> : index + 1}
                    </span>
                    <span className="text-[12px] font-semibold">{step}</span>
                  </span>
                  {index < LIFECYCLE.length - 1 && <span className="mx-2 mb-5 h-[2px] flex-1 rounded-full bg-[#eef0f3]" />}
                </li>
              ))}
            </ol>
          </section>
          <section className="rounded-[16px] bg-white p-5 shadow-[0_0_0_1px_#eceef2]">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#98a0ad]">Note for reviewer</p>
            <div className="mt-3 h-[64px] rounded-[10px] px-3.5 py-3 text-[13px] text-[#98a0ad] shadow-[0_0_0_1px_#e4e7ec]">
              Explain any days below the daily policy…
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
