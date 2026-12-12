import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/cn'
import PhoneStatusBar from './phone-status-bar'
import StatusBadge from './status-badge'

// Illustrative placeholder content (client work is under NDA).
const DAYS = [
  { day: 'Monday', date: '21 Apr', hours: 8 },
  { day: 'Tuesday', date: '22 Apr', hours: 8.5 },
  { day: 'Wednesday', date: '23 Apr', hours: 6 },
  { day: 'Thursday', date: '24 Apr', hours: 9 },
  { day: 'Friday', date: '25 Apr', hours: 6 },
]

/** Weekly hours summary on a phone. */
export default function TimesheetMobile() {
  const total = DAYS.reduce((sum, day) => sum + day.hours, 0)
  return (
    <div className="flex h-full flex-col bg-[#f5f6f8] font-sans text-[#162238]">
      <PhoneStatusBar />
      <div className="flex items-center justify-between px-6 pt-2">
        <h1 className="text-[22px] font-bold tracking-[-0.02em]">This week</h1>
        <StatusBadge tone="slate" label="Draft" />
      </div>
      <div className="mx-6 mt-3 flex items-center justify-between rounded-full bg-white px-2 py-1.5 text-[13.5px] font-semibold shadow-[0_0_0_1px_#e7e9ee]">
        <ChevronLeft size={18} /> 21 – 25 April <ChevronRight size={18} />
      </div>

      <div className="mx-6 mt-5 rounded-[22px] bg-[#162238] p-6 text-white">
        <p className="text-[13px] text-white/60">Hours logged</p>
        <p className="mt-1 text-[40px] font-bold leading-none tracking-[-0.03em] tabular-nums">
          {total.toFixed(1)}
          <span className="ml-1.5 text-[16px] font-medium text-white/55">/ 40 h</span>
        </p>
        <div className="mt-4 h-[7px] rounded-full bg-white/15">
          <div className="h-full rounded-full bg-[#c9b48f]" style={{ width: `${(total / 40) * 100}%` }} />
        </div>
      </div>

      <ul className="mx-6 mt-5 space-y-2">
        {DAYS.map((day) => (
          <li key={day.day} className="flex items-center gap-4 rounded-[14px] bg-white px-4 py-3.5 shadow-[0_0_0_1px_#eceef2]">
            <span className="flex-1 leading-tight">
              <span className="block text-[14.5px] font-semibold">{day.day}</span>
              <span className="block text-[12px] text-[#68707f]">{day.date}</span>
            </span>
            <span className="h-[6px] w-[80px] rounded-full bg-[#eef0f3]">
              <span
                className={cn('block h-full rounded-full', day.hours < 8 ? 'bg-[#e8b04b]' : 'bg-[#162238]')}
                style={{ width: `${Math.min(100, (day.hours / 9) * 100)}%` }}
              />
            </span>
            <span className={cn('w-[44px] text-right text-[14.5px] font-bold tabular-nums', day.hours < 8 && 'text-[#b4372c]')}>
              {day.hours.toFixed(1)}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto px-6 pb-10">
        <span className="flex h-[52px] items-center justify-center rounded-full bg-[#162238] text-[15px] font-semibold text-white">
          Submit timesheet
        </span>
      </div>
    </div>
  )
}
