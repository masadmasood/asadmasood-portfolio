import { Bell, ChartColumn, FolderOpen, House, Search, UserRound } from 'lucide-react'
import { cn } from '@/lib/cn'
import Avatar from './avatar'
import PhoneStatusBar from './phone-status-bar'
import StatusBadge, { type BadgeTone } from './status-badge'

// Illustrative placeholder content (the platform is under NDA).
const STATUS: Record<string, BadgeTone> = { 'In review': 'amber', Assigned: 'blue', Active: 'green' }
const CASES = [
  { id: 'WC-10421', name: 'Jordan Smith', program: 'Job placement', status: 'Active' },
  { id: 'WC-10418', name: 'Priya Nair', program: 'Skills training', status: 'In review' },
  { id: 'WC-10415', name: 'Marcus Brown', program: 'Employment services', status: 'Assigned' },
  { id: 'WC-10402', name: 'Samuel Okafor', program: 'Skills training', status: 'Active' },
]
const TABS = [
  { icon: House, label: 'Home' },
  { icon: FolderOpen, label: 'Cases' },
  { icon: ChartColumn, label: 'Reports' },
  { icon: UserRound, label: 'Profile' },
]

/** Responsive coordinator view listing assigned cases. */
export default function WorkerConnectMobile() {
  return (
    <div className="flex h-full flex-col bg-[#f5f6f8] font-sans text-[#162238]">
      <PhoneStatusBar />
      <div className="flex items-center justify-between px-6 pt-2">
        <div>
          <p className="text-[13px] text-[#68707f]">Good morning</p>
          <h1 className="text-[22px] font-bold tracking-[-0.02em]">My cases</h1>
        </div>
        <span className="grid size-10 place-items-center rounded-full bg-white shadow-[0_0_0_1px_#e7e9ee]">
          <Bell size={17} />
        </span>
      </div>
      <div className="mx-6 mt-4 flex h-11 items-center gap-2 rounded-full bg-white px-4 text-[13.5px] text-[#98a0ad] shadow-[0_0_0_1px_#e7e9ee]">
        <Search size={16} /> Search cases
      </div>
      <div className="mx-6 mt-4 flex gap-2">
        {['All', 'Active', 'In review'].map((label, index) => (
          <span
            key={label}
            className={cn(
              'rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold',
              index === 0 ? 'bg-[#162238] text-white' : 'bg-white shadow-[0_0_0_1px_#e7e9ee]',
            )}
          >
            {label}
          </span>
        ))}
      </div>
      <ul className="mx-6 mt-4 space-y-2.5">
        {CASES.map((item, index) => (
          <li key={item.id} className="rounded-[16px] bg-white p-4 shadow-[0_0_0_1px_#eceef2]">
            <div className="flex items-center gap-3">
              <Avatar name={item.name} size={36} tone={index} />
              <div className="flex-1 leading-tight">
                <p className="text-[14.5px] font-semibold">{item.name}</p>
                <p className="text-[12px] text-[#68707f]">
                  {item.id} · {item.program}
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <StatusBadge tone={STATUS[item.status] ?? 'slate'} label={item.status} />
              <span className="text-[12px] font-semibold text-[#274472]">Open case</span>
            </div>
          </li>
        ))}
      </ul>
      <nav className="mt-auto flex justify-around border-t border-[#e7e9ee] bg-white px-4 pb-8 pt-3">
        {TABS.map(({ icon: Icon, label }) => (
          <span
            key={label}
            className={cn(
              'flex flex-col items-center gap-1 text-[11px] font-semibold',
              label === 'Cases' ? 'text-[#162238]' : 'text-[#a3a9b3]',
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
