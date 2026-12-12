import { BookOpenCheck, ClipboardList, FileText, GraduationCap, LayoutDashboard, MessagesSquare, Settings } from 'lucide-react'
import { cn } from '@/lib/cn'

const ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Assessments', icon: ClipboardList },
  { label: 'Reports', icon: FileText },
  { label: 'Degree Matches', icon: GraduationCap },
  { label: 'Resources', icon: BookOpenCheck },
  { label: 'Consultations', icon: MessagesSquare },
]

/** VCCS: a light sidebar with slate-800 as the single strong colour. */
export default function VccsSidebar({ active }: { active: number }) {
  return (
    <aside className="flex w-[220px] shrink-0 flex-col border-r border-[#e2e8f0] bg-white px-4 pb-5 pt-6">
      <div className="flex items-center gap-2.5 px-2">
        <span className="grid size-9 place-items-center rounded-lg bg-[#1e293b] text-[13px] font-bold text-white">V</span>
        <span className="leading-tight">
          <span className="block text-[16px] font-bold text-[#0f172a]">VCCS</span>
          <span className="block text-[10.5px] text-[#64748b]">Career Counselling</span>
        </span>
      </div>
      <ul className="mt-9 space-y-1">
        {ITEMS.map(({ label, icon: Icon }, index) => (
          <li
            key={label}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-[9px] text-[13.5px] font-medium',
              index === active ? 'bg-[#1e293b] text-white' : 'text-[#475569]',
            )}
          >
            <Icon size={17} strokeWidth={1.9} />
            {label}
          </li>
        ))}
      </ul>
      <div className="mt-auto space-y-3">
        <div className="flex items-center gap-3 px-3 text-[13.5px] font-medium text-[#475569]">
          <Settings size={17} strokeWidth={1.9} /> Settings
        </div>
        <div className="rounded-xl bg-[#f1f5f9] p-3.5">
          <p className="text-[12.5px] font-semibold text-[#0f172a]">Book a counsellor</p>
          <p className="mt-1 text-[11px] leading-snug text-[#64748b]">Talk through your report in a 30-minute session.</p>
          <span className="mt-3 block rounded-md bg-[#1e293b] py-1.5 text-center text-[11.5px] font-semibold text-white">Schedule</span>
        </div>
      </div>
    </aside>
  )
}
