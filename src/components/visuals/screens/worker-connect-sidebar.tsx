import { BriefcaseBusiness, ChartColumn, FolderOpen, LayoutDashboard, Network, Users } from 'lucide-react'
import AppSidebar from './app-sidebar'

/** Sidebar shared by the illustrative WorkerConnect screens (deliberately unbranded). */
export default function WorkerConnectSidebar({ active }: { active: number }) {
  return (
    <AppSidebar
      brand={
        <span className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-[9px] bg-white/10">
            <Network size={17} />
          </span>
          <span className="leading-tight">
            <span className="block text-[17px] font-bold tracking-[-0.02em]">WorkerConnect</span>
            <span className="block text-[11px] text-white/55">Workforce operations</span>
          </span>
        </span>
      }
      items={[
        { label: 'Dashboard', icon: LayoutDashboard },
        { label: 'Workers', icon: Users },
        { label: 'Cases', icon: FolderOpen, badge: '36' },
        { label: 'Programs', icon: BriefcaseBusiness },
        { label: 'Reports', icon: ChartColumn },
      ]}
      active={active}
    />
  )
}
