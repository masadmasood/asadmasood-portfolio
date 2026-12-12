import { CalendarCheck2, ChartColumn, Clock3, FolderKanban, LayoutGrid, Settings, Users } from 'lucide-react'
import { cn } from '@/lib/cn'

const ITEMS = [
  { label: 'Dashboard', icon: LayoutGrid },
  { label: 'My Timesheets', icon: Clock3 },
  { label: 'Approvals', icon: CalendarCheck2, badge: '12' },
  { label: 'Projects', icon: FolderKanban },
  { label: 'Employees', icon: Users },
  { label: 'Reports', icon: ChartColumn },
  { label: 'Settings', icon: Settings },
]

/** The Timesheet ERP's signature red sidebar (Poppins, white type). */
export default function TimesheetSidebar({ active }: { active: number }) {
  return (
    <aside className="flex w-[228px] shrink-0 flex-col bg-[#d7263d] px-4 pb-5 pt-6 text-white">
      <div className="flex items-center gap-2.5 px-2">
        <span className="grid size-9 place-items-center rounded-lg bg-white text-[#d7263d]">
          <Clock3 size={19} strokeWidth={2.4} />
        </span>
        <span className="text-[19px] font-semibold tracking-[-0.01em]">Timesheet</span>
      </div>
      <p className="mt-9 px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-white/60">Menu</p>
      <ul className="mt-3 space-y-1">
        {ITEMS.map(({ label, icon: Icon, badge }, index) => (
          <li
            key={label}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-[10px] text-[13.5px] font-medium',
              index === active ? 'bg-white text-[#d7263d] shadow-[0_6px_14px_-8px_rgb(0_0_0/0.35)]' : 'text-white/85',
            )}
          >
            <Icon size={17} strokeWidth={2} />
            <span className="flex-1">{label}</span>
            {badge && (
              <span
                className={cn(
                  'rounded-full px-2 py-[1px] text-[11px] font-semibold',
                  index === active ? 'bg-[#d7263d] text-white' : 'bg-white/20',
                )}
              >
                {badge}
              </span>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex items-center gap-3 rounded-lg bg-black/15 px-3 py-3">
        <span className="grid size-9 place-items-center rounded-full bg-white text-[12px] font-semibold text-[#d7263d]">HR</span>
        <span className="leading-tight">
          <span className="block text-[13px] font-semibold">Hannah Reed</span>
          <span className="block text-[11px] text-white/70">Operations Manager</span>
        </span>
      </div>
    </aside>
  )
}
