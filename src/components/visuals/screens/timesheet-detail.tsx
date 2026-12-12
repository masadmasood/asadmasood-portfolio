import { ChevronLeft, ChevronRight, Info, Plus, Send } from 'lucide-react'
import { cn } from '@/lib/cn'
import TimesheetSidebar from './timesheet-sidebar'

const DAYS = ['Mon 21', 'Tue 22', 'Wed 23', 'Thu 24', 'Fri 25', 'Sat 26', 'Sun 27']

const ROWS = [
  { project: 'Client Portal', task: 'Frontend development', hours: [6, 6, 5, 6, 5, 0, 0] },
  { project: 'Client Portal', task: 'Code review', hours: [1, 1, 1, 0.5, 1, 0, 0] },
  { project: 'Internal Tools', task: 'Reporting module', hours: [0, 1, 1.5, 1, 0, 0, 0] },
  { project: 'Operations', task: 'Team meetings', hours: [1, 0, 0.5, 0.5, 1, 0, 0] },
  { project: 'Training', task: 'Security workshop', hours: [0, 0, 0, 0, 0.5, 0, 0] },
]

/** Weekly entry: a project-by-day grid with live totals, inline validation and one submit action. */
export default function TimesheetDetail() {
  const totals = DAYS.map((_, day) => ROWS.reduce((sum, row) => sum + (row.hours[day] ?? 0), 0))
  const week = totals.reduce((sum, value) => sum + value, 0)

  return (
    <div className="flex h-full bg-white font-[family-name:var(--font-poppins)] text-[#111]">
      <TimesheetSidebar active={1} />
      <main className="flex min-w-0 flex-1 flex-col px-8 pt-7">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[12px] font-medium text-[#888]">Timesheets / My Timesheet</p>
            <h1 className="mt-1 text-[24px] font-semibold tracking-[-0.01em]">Weekly Timesheet</h1>
          </div>
          <div className="flex items-center gap-3 text-[13px] font-medium">
            <span className="flex items-center gap-3 rounded-lg border border-[#e5e5e5] px-2 py-1.5">
              <ChevronLeft size={16} /> 21 – 27 Apr 2025 <ChevronRight size={16} />
            </span>
            <span className="rounded-full bg-[#eef0f4] px-3 py-1 text-[12px] font-semibold text-[#3b4252]">Draft</span>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-lg border border-[#ececec]">
          <table className="w-full text-[12.5px]">
            <thead className="bg-[#111] text-[11px] font-semibold uppercase tracking-[0.06em] text-white">
              <tr>
                <th className="py-3 pl-4 text-left">Project</th>
                <th className="py-3 text-left">Task</th>
                {DAYS.map((day) => (
                  <th key={day} className="py-3 text-center">
                    {day}
                  </th>
                ))}
                <th className="py-3 pr-4 text-center">Total</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.task} className="border-b border-[#f1f1f1]">
                  <td className="py-2.5 pl-4 font-medium">{row.project}</td>
                  <td className="py-2.5 text-[#666]">{row.task}</td>
                  {row.hours.map((value, index) => (
                    <td key={index} className="px-1 py-2 text-center">
                      <span
                        className={cn(
                          'mx-auto block w-[52px] rounded-md border py-1 tabular-nums',
                          index > 4 ? 'border-[#f1f1f1] bg-[#fafafa] text-[#bbb]' : 'border-[#e3e3e3]',
                          index === 2 && row.task === 'Frontend development' && 'border-[#d7263d] ring-2 ring-[#d7263d]/15',
                        )}
                      >
                        {value ? value.toFixed(1) : '–'}
                      </span>
                    </td>
                  ))}
                  <td className="py-2.5 pr-4 text-center font-semibold tabular-nums">
                    {row.hours.reduce((sum, value) => sum + value, 0).toFixed(1)}
                  </td>
                </tr>
              ))}
              <tr className="bg-[#fafafa] font-semibold">
                <td className="py-3 pl-4" colSpan={2}>
                  Daily total
                </td>
                {totals.map((value, index) => (
                  <td key={index} className={cn('py-3 text-center tabular-nums', index < 5 && value < 8 && 'text-[#d7263d]')}>
                    {value ? value.toFixed(1) : '–'}
                  </td>
                ))}
                <td className="py-3 pr-4 text-center tabular-nums text-[#d7263d]">{week.toFixed(1)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <span className="mt-3 flex w-fit items-center gap-2 text-[13px] font-medium text-[#d7263d]">
          <Plus size={15} /> Add row
        </span>

        <div className="mt-6 flex items-start gap-3 rounded-lg border-l-4 border-[#d7263d] bg-[#fff5f6] px-4 py-3 text-[12.5px]">
          <Info size={16} className="mt-0.5 shrink-0 text-[#d7263d]" />
          <p>
            <span className="font-semibold">Wednesday is below the 8-hour policy.</span> Add a note for your approver before submitting, or
            log the missing time.
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between border-t border-[#ececec] py-5 text-[13px]">
          <span className="text-[#777]">
            Approver: <span className="font-medium text-[#111]">Hannah Reed</span> · Last saved 2 minutes ago
          </span>
          <span className="flex items-center gap-2.5 font-medium">
            <span className="rounded-lg border border-[#e5e5e5] px-4 py-2">Save Draft</span>
            <span className="flex items-center gap-2 rounded-lg bg-[#d7263d] px-4 py-2 text-white">
              <Send size={14} /> Submit for Approval
            </span>
          </span>
        </div>
      </main>
    </div>
  )
}
