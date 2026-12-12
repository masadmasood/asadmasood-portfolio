import { ChevronLeft, ChevronRight, Menu } from 'lucide-react'
import { cn } from '@/lib/cn'
import PhoneStatusBar from './phone-status-bar'

const DAYS = [
  { day: 'Monday', date: '21 Apr', hours: 8, status: 'ok' },
  { day: 'Tuesday', date: '22 Apr', hours: 8, status: 'ok' },
  { day: 'Wednesday', date: '23 Apr', hours: 6.5, status: 'low' },
  { day: 'Thursday', date: '24 Apr', hours: 8, status: 'ok' },
  { day: 'Friday', date: '25 Apr', hours: 7.5, status: 'low' },
]

/** Mobile: the same week as a compact red-headed table. */
export default function TimesheetMobile() {
  const total = DAYS.reduce((sum, day) => sum + day.hours, 0)
  return (
    <div className="flex h-full flex-col bg-white font-[family-name:var(--font-poppins)] text-[#111]">
      <div className="bg-[#d7263d] pb-6 text-white">
        <PhoneStatusBar dark />
        <div className="flex items-center justify-between px-5 pt-2">
          <Menu size={22} />
          <span className="text-[17px] font-semibold">My Timesheet</span>
          <span className="grid size-8 place-items-center rounded-full bg-white text-[11px] font-semibold text-[#d7263d]">EM</span>
        </div>
        <div className="mt-6 flex items-center justify-between px-5 text-[13px] font-medium">
          <ChevronLeft size={18} />
          <span>Week of 21 – 27 Apr</span>
          <ChevronRight size={18} />
        </div>
      </div>
      <div className="mx-5 -mt-4 grid grid-cols-3 overflow-hidden rounded-lg border border-[#ececec] bg-white text-center shadow-[0_10px_24px_-14px_rgb(0_0_0/0.3)]">
        {[
          ['Logged', `${total.toFixed(1)}h`],
          ['Target', '40.0h'],
          ['Status', 'Draft'],
        ].map(([label, value], index) => (
          <div key={label} className={cn('py-3', index > 0 && 'border-l border-[#ececec]')}>
            <p className="text-[11px] text-[#888]">{label}</p>
            <p className={cn('mt-0.5 text-[15px] font-semibold', index === 0 && 'text-[#d7263d]')}>{value}</p>
          </div>
        ))}
      </div>
      <table className="mx-5 mt-5 text-[13px]">
        <thead className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#888]">
          <tr className="border-b border-[#ececec]">
            <th className="py-2.5 text-left">Day</th>
            <th className="py-2.5 text-right">Hours</th>
          </tr>
        </thead>
        <tbody>
          {DAYS.map((row) => (
            <tr key={row.day} className="border-b border-[#f1f1f1]">
              <td className="py-3.5">
                <span className="block font-medium">{row.day}</span>
                <span className="text-[11.5px] text-[#999]">{row.date}</span>
              </td>
              <td className={cn('py-3.5 text-right text-[15px] font-semibold tabular-nums', row.status === 'low' && 'text-[#d7263d]')}>
                {row.hours.toFixed(1)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-auto px-5 pb-9">
        <div className="rounded-lg bg-[#d7263d] py-3.5 text-center text-[14px] font-semibold text-white">Submit for Approval</div>
      </div>
    </div>
  )
}
