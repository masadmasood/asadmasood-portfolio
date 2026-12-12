import { ChartColumn, CheckCheck, Clock3, FolderKanban, LayoutDashboard, Users } from 'lucide-react'
import AppSidebar from './app-sidebar'

/** Sidebar shared by the illustrative Timesheet screens. */
export default function TimesheetSidebar({ active }: { active: number }) {
  return (
    <AppSidebar
      brand={
        <span className="flex items-center gap-2.5 text-[19px] font-bold tracking-[-0.02em]">
          <span className="grid size-8 place-items-center rounded-[9px] bg-white/10">
            <Clock3 size={17} />
          </span>
          Timesheets
        </span>
      }
      items={[
        { label: 'Overview', icon: LayoutDashboard },
        { label: 'My Timesheet', icon: Clock3 },
        { label: 'Approvals', icon: CheckCheck, badge: '12' },
        { label: 'Projects', icon: FolderKanban },
        { label: 'Team', icon: Users },
        { label: 'Reports', icon: ChartColumn },
      ]}
      active={active}
    />
  )
}
