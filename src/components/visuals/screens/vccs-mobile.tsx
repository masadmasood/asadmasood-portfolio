import { ChevronLeft, ChevronRight } from 'lucide-react'
import PhoneStatusBar from './phone-status-bar'
import { areaPaths, VCCS_FONT } from './vccs-chart'

const MATCHES = [
  { name: 'Software Engineering', match: 94 },
  { name: 'Data Science', match: 89 },
  { name: 'Computer Science', match: 87 },
]

/** Mobile report summary: score card, a compact area chart and ranked matches. */
export default function VccsMobile() {
  const chart = areaPaths([42, 48, 46, 58, 63, 61, 72, 78, 84, 88], 330, 90, 100)
  return (
    <div className="flex h-full flex-col bg-white text-[#0f172a]" style={VCCS_FONT}>
      <PhoneStatusBar />
      <div className="flex items-center justify-between px-5 pt-1">
        <ChevronLeft size={22} className="text-[#475569]" />
        <span className="text-[16px] font-semibold">My Report</span>
        <span className="size-[22px]" />
      </div>
      <div className="mx-5 mt-5 rounded-2xl bg-[#1e293b] p-5 text-white">
        <p className="text-[12px] text-white/60">Overall career fit</p>
        <p className="mt-1 text-[40px] font-bold leading-none">88%</p>
        <p className="mt-2 text-[13px] text-white/75">Strong fit for software and data careers.</p>
      </div>
      <div className="mx-5 mt-4 rounded-2xl bg-[#f1f5f9] p-4">
        <p className="text-[13px] font-semibold">Match score over time</p>
        <svg viewBox="0 0 330 90" className="mt-3 h-[90px] w-full">
          <defs>
            <linearGradient id="vccs-mobile-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#1e293b" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={chart.area} fill="url(#vccs-mobile-area)" />
          <path d={chart.line} fill="none" stroke="#1e293b" strokeWidth="2.5" />
        </svg>
      </div>
      <div className="mx-5 mt-4 rounded-2xl bg-[#f1f5f9] p-4">
        <p className="text-[13px] font-semibold">Top degree matches</p>
        <ul className="mt-3 space-y-3">
          {MATCHES.map((item) => (
            <li key={item.name} className="text-[13px]">
              <span className="flex justify-between">
                <span className="font-medium">{item.name}</span>
                <span className="font-semibold">{item.match}%</span>
              </span>
              <span className="mt-1.5 block h-2 overflow-hidden rounded-full bg-[#e2e8f0]">
                <span className="block h-full rounded-full bg-[#1e293b]" style={{ width: `${item.match}%` }} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-5 mt-auto mb-9 flex items-center justify-between rounded-xl bg-[#1e293b] px-4 py-3.5 text-[14px] font-semibold text-white">
        Book a counsellor <ChevronRight size={18} />
      </div>
    </div>
  )
}
