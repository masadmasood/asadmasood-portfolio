import { ArrowRight, ChevronLeft, ClipboardList, CodeXml, Database, FileUser, House, Palette, UserRound } from 'lucide-react'
import { cn } from '@/lib/cn'
import PhoneStatusBar from './phone-status-bar'

// Illustrative placeholder content: not a screenshot of the live product.
const MATCHES = [
  { icon: CodeXml, name: 'Software Engineering', score: 94 },
  { icon: Database, name: 'Data Science', score: 89 },
  { icon: Palette, name: 'Product Design', score: 81 },
]
const TABS = [
  { icon: House, label: 'Home' },
  { icon: ClipboardList, label: 'Tests' },
  { icon: FileUser, label: 'Report' },
  { icon: UserRound, label: 'Profile' },
]

/** VCCS career report on a phone. */
export default function VccsMobile() {
  return (
    <div className="flex h-full flex-col bg-[#f5f6f8] font-sans text-[#162238]">
      <PhoneStatusBar />
      <div className="flex items-center gap-3 px-6 pt-2">
        <span className="grid size-9 place-items-center rounded-full bg-white shadow-[0_0_0_1px_#e7e9ee]">
          <ChevronLeft size={18} />
        </span>
        <h1 className="text-[20px] font-bold tracking-[-0.02em]">Career Report</h1>
      </div>

      <div className="mx-6 mt-5 rounded-[22px] bg-[#162238] p-6 text-white">
        <div className="flex items-center gap-5">
          <div className="relative size-[92px]">
            <svg viewBox="0 0 80 80" className="size-full -rotate-90">
              <circle cx="40" cy="40" r="33" fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="8" />
              <circle cx="40" cy="40" r="33" fill="none" stroke="#34c48a" strokeWidth="8" strokeLinecap="round" strokeDasharray="182 208" />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-[24px] font-bold">88%</span>
          </div>
          <div>
            <p className="text-[13px] text-white/60">Strong fit for</p>
            <p className="mt-1 text-[19px] font-bold leading-snug">Software Engineering</p>
          </div>
        </div>
      </div>

      <h2 className="mx-6 mt-7 text-[15px] font-bold">Top matches</h2>
      <ul className="mx-6 mt-3 space-y-2.5">
        {MATCHES.map(({ icon: Icon, name, score }) => (
          <li key={name} className="flex items-center gap-3.5 rounded-[16px] bg-white p-4 shadow-[0_0_0_1px_#eceef2]">
            <span className="grid size-10 place-items-center rounded-[11px] bg-[#eef2f8] text-[#274472]">
              <Icon size={18} strokeWidth={1.8} />
            </span>
            <span className="flex-1 text-[14.5px] font-semibold">{name}</span>
            <span className="rounded-full bg-[#e3f4ea] px-2.5 py-1 text-[12px] font-bold text-[#1f7a4a]">{score}%</span>
          </li>
        ))}
      </ul>

      <div className="mx-6 mt-5 flex items-center justify-between rounded-[16px] bg-[#efe9df] p-4">
        <div>
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#8e7f6b]">Next step</p>
          <p className="mt-1 text-[14.5px] font-semibold">Book a consultation</p>
        </div>
        <span className="grid size-10 place-items-center rounded-full bg-[#162238] text-white">
          <ArrowRight size={17} />
        </span>
      </div>

      <nav className="mt-auto flex justify-around border-t border-[#e7e9ee] bg-white px-4 pb-8 pt-3">
        {TABS.map(({ icon: Icon, label }) => (
          <span
            key={label}
            className={cn(
              'flex flex-col items-center gap-1 text-[11px] font-semibold',
              label === 'Report' ? 'text-[#162238]' : 'text-[#a3a9b3]',
            )}
          >
            <Icon size={21} strokeWidth={1.8} />
            {label}
          </span>
        ))}
      </nav>
    </div>
  )
}
