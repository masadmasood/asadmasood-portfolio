import { CalendarDays, ChevronRight, Search } from 'lucide-react'
import { cn } from '@/lib/cn'
import Avatar from './avatar'
import StatusBadge, { type BadgeTone } from './status-badge'
import TimesheetSidebar from './timesheet-sidebar'

// Illustrative placeholder content: names and figures are invented (client work is under NDA).
const STATUS: Record<string, BadgeTone> = { Pending: 'amber', Approved: 'green', 'Needs revision': 'red' }
const ROWS = [
  { name: 'Ava Smith', role: 'Product Designer', hours: '40.00', status: 'Pending' },
  { name: 'Ben Johnson', role: 'Frontend Developer', hours: '38.50', status: 'Pending' },
  { name: 'Emma Martinez', role: 'Product Manager', hours: '40.00', status: 'Needs revision' },
  { name: 'Carla Lopez', role: 'Backend Developer', hours: '42.00', status: 'Approved' },
  { name: 'Daniel Wilson', role: 'QA Engineer', hours: '37.50', status: 'Pending' },
  { name: 'Grace Harris', role: 'UX Researcher', hours: '39.00', status: 'Approved' },
  { name: 'James Lee', role: 'Full Stack Developer', hours: '41.50', status: 'Pending' },
  { name: 'Karen Taylor', role: 'Data Analyst', hours: '37.00', status: 'Approved' },
]
const KPIS = [
  { label: 'Pending review', value: '12' },
  { label: 'Needs revision', value: '3' },
  { label: 'Approved this week', value: '48' },
  { label: 'Hours logged', value: '1,284' },
]
const DAYS = [
  { day: 'Mon', hours: 8 },
  { day: 'Tue', hours: 8.5 },
  { day: 'Wed', hours: 6 },
  { day: 'Thu', hours: 9 },
  { day: 'Fri', hours: 8.5 },
]

/** Reviewer queue: one status field drives every badge, tab and action. */
export default function TimesheetDesktop() {
  return (
    <div className="flex h-full bg-[#f5f6f8] font-sans text-[#162238]">
      <TimesheetSidebar active={2} />
      <div className="flex min-w-0 flex-1 flex-col px-8 pt-7">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-[26px] font-bold tracking-[-0.025em]">Approvals</h1>
            <p className="mt-0.5 flex items-center gap-2 text-[13px] text-[#68707f]">
              <CalendarDays size={14} /> Week of 21 – 25 April
            </p>
          </div>
          <span className="flex h-10 w-[240px] items-center gap-2 rounded-full bg-white px-4 text-[13px] text-[#98a0ad] shadow-[0_0_0_1px_#e7e9ee]">
            <Search size={15} /> Search people or projects
          </span>
        </header>

        <div className="mt-5 grid grid-cols-4 gap-4">
          {KPIS.map((kpi) => (
            <div key={kpi.label} className="rounded-[14px] bg-white px-5 py-4 shadow-[0_0_0_1px_#eceef2]">
              <p className="text-[12.5px] text-[#68707f]">{kpi.label}</p>
              <p className="mt-1 text-[24px] font-bold tracking-[-0.02em]">{kpi.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex min-h-0 flex-1 gap-5">
          <section className="min-w-0 flex-1 rounded-t-[16px] bg-white shadow-[0_0_0_1px_#eceef2]">
            <div className="flex gap-6 border-b border-[#eff1f4] px-5 pt-4 text-[13.5px] font-semibold">
              <span className="flex items-center gap-2 border-b-2 border-[#162238] pb-3">
                Pending <span className="rounded-full bg-[#162238] px-2 text-[11px] text-white">12</span>
              </span>
              <span className="pb-3 text-[#98a0ad]">Needs revision</span>
              <span className="pb-3 text-[#98a0ad]">Approved</span>
            </div>
            <div className="grid grid-cols-[1fr_90px_130px_24px] px-5 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#98a0ad]">
              <span>Employee</span>
              <span>Hours</span>
              <span>Status</span>
              <span />
            </div>
            <ul>
              {ROWS.map((row, index) => (
                <li
                  key={row.name}
                  className={cn(
                    'grid grid-cols-[1fr_90px_130px_24px] items-center border-t border-[#f1f2f5] px-5 py-[9px]',
                    index === 2 && 'bg-[#f5f7fb] shadow-[inset_3px_0_0_#162238]',
                  )}
                >
                  <span className="flex items-center gap-3">
                    <Avatar name={row.name} size={30} tone={index} />
                    <span className="leading-tight">
                      <span className="block text-[13.5px] font-semibold">{row.name}</span>
                      <span className="block text-[11.5px] text-[#68707f]">{row.role}</span>
                    </span>
                  </span>
                  <span className="text-[13.5px] font-medium tabular-nums">{row.hours}</span>
                  <StatusBadge tone={STATUS[row.status] ?? 'slate'} label={row.status} />
                  <ChevronRight size={15} className="text-[#a3a9b3]" />
                </li>
              ))}
            </ul>
          </section>

          <aside className="w-[290px] shrink-0 rounded-t-[16px] bg-white p-5 shadow-[0_0_0_1px_#eceef2,0_20px_40px_-24px_rgb(16_25_43/0.3)]">
            <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#98a0ad]">Timesheet details</p>
            <div className="mt-4 flex items-center gap-3">
              <Avatar name="Emma Martinez" size={40} />
              <div className="leading-tight">
                <p className="text-[15px] font-bold">Emma Martinez</p>
                <p className="text-[12px] text-[#68707f]">Product Manager</p>
              </div>
            </div>
            <div className="mt-5 flex h-[110px] items-end justify-between gap-2.5 rounded-[12px] bg-[#f7f8fa] px-4 pb-3 pt-4">
              {DAYS.map((day) => (
                <div key={day.day} className="flex flex-1 flex-col items-center gap-1.5">
                  <div
                    className={cn('w-full rounded-[5px]', day.hours < 8 ? 'bg-[#e8b04b]' : 'bg-[#162238]')}
                    style={{ height: day.hours * 7 }}
                  />
                  <span className="text-[11px] font-semibold text-[#68707f]">{day.day}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between border-b border-[#eff1f4] pb-3 text-[14px]">
              <span className="font-semibold">Total hours</span>
              <span className="text-[18px] font-bold tabular-nums">40.00</span>
            </div>
            <p className="mt-3 text-[12px] font-bold uppercase tracking-[0.08em] text-[#98a0ad]">Reviewer note</p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#4b5466]">
              Wednesday is short of the daily policy. Please add a note or reallocate hours.
            </p>
            <span className="mt-5 flex h-10 items-center justify-center rounded-full bg-[#162238] text-[13.5px] font-semibold text-white">
              Approve
            </span>
            <span className="mt-2.5 flex h-10 items-center justify-center rounded-full text-[13.5px] font-semibold shadow-[0_0_0_1px_#d9dde4]">
              Request changes
            </span>
          </aside>
        </div>
      </div>
    </div>
  )
}
