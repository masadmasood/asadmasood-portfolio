import { Bell, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Download, MoreHorizontal, Search, X } from 'lucide-react'
import { cn } from '@/lib/cn'
import TimesheetSidebar from './timesheet-sidebar'

type Status = 'Pending' | 'Approved' | 'Rejected' | 'Revision'

const STATUS: Record<Status, string> = {
  Pending: 'bg-[#fff4e5] text-[#b25e09]',
  Approved: 'bg-[#e7f6ec] text-[#167a3e]',
  Rejected: 'bg-[#fde8ea] text-[#c21d33]',
  Revision: 'bg-[#eef0f4] text-[#3b4252]',
}

const ROWS: Array<{ name: string; dept: string; hours: number[]; status: Status; selected?: boolean }> = [
  { name: 'Emma Martinez', dept: 'Product', hours: [8, 8, 8, 8, 8], status: 'Pending', selected: true },
  { name: 'Liam Johnson', dept: 'Engineering', hours: [8, 9, 8.5, 8, 7], status: 'Pending' },
  { name: 'Olivia Brown', dept: 'Design', hours: [7.5, 8, 8, 8, 6], status: 'Revision' },
  { name: 'Noah Williams', dept: 'Engineering', hours: [8, 8, 8, 8, 8], status: 'Approved' },
  { name: 'Ava Davis', dept: 'Finance', hours: [8, 7, 8, 8, 8], status: 'Approved' },
  { name: 'Ethan Wilson', dept: 'Support', hours: [9, 9, 8, 8, 4], status: 'Rejected' },
  { name: 'Sophia Clark', dept: 'Marketing', hours: [8, 8, 7.5, 8, 8], status: 'Pending' },
  { name: 'Mason Lewis', dept: 'Engineering', hours: [8, 8, 8, 9, 8], status: 'Approved' },
  { name: 'Isabella Hall', dept: 'Operations', hours: [6, 8, 8, 8, 8], status: 'Pending' },
]

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

/** Approvals: the ERP is table first; one dense, sortable grid with inline approve / reject. */
export default function TimesheetDesktop() {
  return (
    <div className="flex h-full bg-white font-[family-name:var(--font-poppins)] text-[#111]">
      <TimesheetSidebar active={2} />
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[64px] items-center justify-between border-b border-[#ececec] px-7">
          <div className="flex w-[340px] items-center gap-2 rounded-lg border border-[#e5e5e5] px-3 py-2 text-[13px] text-[#9a9a9a]">
            <Search size={15} /> Search employees, projects…
          </div>
          <div className="flex items-center gap-4 text-[#444]">
            <Bell size={18} />
            <span className="grid size-8 place-items-center rounded-full bg-[#111] text-[11px] font-semibold text-white">HR</span>
          </div>
        </header>

        <div className="flex items-end justify-between px-7 pt-6">
          <div>
            <p className="text-[12px] font-medium text-[#888]">Timesheets / Approvals</p>
            <h1 className="mt-1 text-[24px] font-semibold tracking-[-0.01em]">Timesheet Approvals</h1>
          </div>
          <div className="flex items-center gap-2.5 text-[13px] font-medium">
            <span className="flex items-center gap-2 rounded-lg border border-[#e5e5e5] px-3 py-2">
              <CalendarDays size={15} /> 21 – 25 Apr 2025 <ChevronDown size={14} />
            </span>
            <span className="flex items-center gap-2 rounded-lg border border-[#e5e5e5] px-3 py-2">
              <Download size={15} /> Export
            </span>
            <span className="rounded-lg bg-[#d7263d] px-4 py-2 text-white">Approve Selected (1)</span>
          </div>
        </div>

        <div className="flex items-center gap-2 px-7 pt-5 text-[12.5px] font-medium">
          {['All 48', 'Pending 12', 'Revision 3', 'Approved 30', 'Rejected 3'].map((tab, index) => (
            <span key={tab} className={cn('rounded-md px-3 py-1.5', index === 1 ? 'bg-[#111] text-white' : 'text-[#666]')}>
              {tab}
            </span>
          ))}
          <span className="ml-auto flex items-center gap-1.5 rounded-md border border-[#e5e5e5] px-3 py-1.5 text-[#555]">
            Department: All <ChevronDown size={13} />
          </span>
        </div>

        <div className="mx-7 mt-4 overflow-hidden rounded-lg border border-[#ececec]">
          <table className="w-full text-left text-[12.5px]">
            <thead className="bg-[#fafafa] text-[11px] font-semibold uppercase tracking-[0.06em] text-[#777]">
              <tr className="border-b border-[#ececec]">
                <th className="w-10 py-3 pl-4">
                  <span className="block size-4 rounded border border-[#cfcfcf]" />
                </th>
                <th className="py-3">Employee</th>
                <th className="py-3">Department</th>
                {DAYS.map((day) => (
                  <th key={day} className="py-3 text-center">
                    {day}
                  </th>
                ))}
                <th className="py-3 text-center">Total</th>
                <th className="py-3">Status</th>
                <th className="py-3 pr-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => {
                const total = row.hours.reduce((sum, value) => sum + value, 0)
                return (
                  <tr key={row.name} className={cn('border-b border-[#f1f1f1] last:border-0', row.selected && 'bg-[#fff5f6]')}>
                    <td className="py-[9px] pl-4">
                      <span
                        className={cn(
                          'grid size-4 place-items-center rounded border',
                          row.selected ? 'border-[#d7263d] bg-[#d7263d] text-white' : 'border-[#cfcfcf]',
                        )}
                      >
                        {row.selected && <Check size={11} strokeWidth={3} />}
                      </span>
                    </td>
                    <td className="py-[9px] font-medium">{row.name}</td>
                    <td className="py-[9px] text-[#666]">{row.dept}</td>
                    {row.hours.map((value, index) => (
                      <td
                        key={index}
                        className={cn('py-[9px] text-center tabular-nums', value < 7 ? 'font-semibold text-[#d7263d]' : 'text-[#333]')}
                      >
                        {value.toFixed(1)}
                      </td>
                    ))}
                    <td className="py-[9px] text-center font-semibold tabular-nums">{total.toFixed(1)}</td>
                    <td className="py-[9px]">
                      <span className={cn('rounded-full px-2.5 py-[3px] text-[11px] font-semibold', STATUS[row.status])}>{row.status}</span>
                    </td>
                    <td className="py-[9px] pr-4">
                      <span className="flex items-center justify-end gap-1.5 text-[#777]">
                        <span className="grid size-6 place-items-center rounded-md bg-[#e7f6ec] text-[#167a3e]">
                          <Check size={13} strokeWidth={2.5} />
                        </span>
                        <span className="grid size-6 place-items-center rounded-md bg-[#fde8ea] text-[#c21d33]">
                          <X size={13} strokeWidth={2.5} />
                        </span>
                        <MoreHorizontal size={15} />
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="mx-7 flex items-center justify-between py-4 text-[12px] text-[#777]">
          <span>Showing 1–9 of 48 timesheets</span>
          <span className="flex items-center gap-1.5">
            <ChevronLeft size={15} />
            {[1, 2, 3, 4, 5].map((page) => (
              <span
                key={page}
                className={cn('grid size-7 place-items-center rounded-md', page === 1 ? 'bg-[#d7263d] text-white' : 'text-[#444]')}
              >
                {page}
              </span>
            ))}
            <ChevronRight size={15} />
          </span>
        </div>
      </main>
    </div>
  )
}
