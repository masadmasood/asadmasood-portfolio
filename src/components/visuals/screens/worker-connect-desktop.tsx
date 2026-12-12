import { Check, Plus, Search, SlidersHorizontal } from 'lucide-react'
import { cn } from '@/lib/cn'
import Avatar from './avatar'
import StatusBadge, { type BadgeTone } from './status-badge'
import WorkerConnectSidebar from './worker-connect-sidebar'

// Illustrative placeholder content: case data is invented (the platform is under NDA).
const STATUS: Record<string, BadgeTone> = { Intake: 'slate', 'In review': 'amber', Assigned: 'blue', Active: 'green' }
const FILTERS = [
  { label: 'All', count: 248 },
  { label: 'Intake', count: 36 },
  { label: 'In review', count: 52 },
  { label: 'Assigned', count: 71 },
  { label: 'Active', count: 89 },
]
const CASES = [
  { id: 'WC-10421', name: 'Jordan Smith', program: 'Job placement', status: 'Active', updated: '10:24 AM' },
  { id: 'WC-10418', name: 'Priya Nair', program: 'Skills training', status: 'In review', updated: '9:51 AM' },
  { id: 'WC-10415', name: 'Marcus Brown', program: 'Employment services', status: 'Assigned', updated: '9:12 AM' },
  { id: 'WC-10409', name: 'Elena Garcia', program: 'Job placement', status: 'Intake', updated: 'Yesterday' },
  { id: 'WC-10402', name: 'Samuel Okafor', program: 'Skills training', status: 'Active', updated: 'Yesterday' },
  { id: 'WC-10398', name: 'Hannah Kim', program: 'Employment services', status: 'Assigned', updated: 'Mon' },
  { id: 'WC-10391', name: 'Luis Romero', program: 'Job placement', status: 'In review', updated: 'Mon' },
  { id: 'WC-10386', name: 'Aisha Rahman', program: 'Skills training', status: 'Active', updated: 'Mon' },
]
const STEPS = [
  { label: 'Intake', date: 'Apr 3' },
  { label: 'Review', date: 'Apr 8' },
  { label: 'Assigned', date: 'Apr 15' },
  { label: 'Active', date: 'Apr 22' },
]

/** Coordinator case queue with a predictable status model and summary panel. */
export default function WorkerConnectDesktop() {
  return (
    <div className="flex h-full bg-[#f5f6f8] font-sans text-[#162238]">
      <WorkerConnectSidebar active={2} />
      <div className="flex min-w-0 flex-1 flex-col px-8 pt-7">
        <header className="flex items-center justify-between">
          <h1 className="text-[26px] font-bold tracking-[-0.025em]">Cases</h1>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-[250px] items-center gap-2 rounded-full bg-white px-4 text-[13px] text-[#98a0ad] shadow-[0_0_0_1px_#e7e9ee]">
              <Search size={15} /> Search workers or case IDs
            </span>
            <span className="flex h-10 items-center gap-2 rounded-full bg-[#162238] px-4 text-[13.5px] font-semibold text-white">
              <Plus size={16} /> New case
            </span>
          </div>
        </header>

        <div className="mt-5 flex items-center gap-2">
          {FILTERS.map((filter, index) => (
            <span
              key={filter.label}
              className={cn(
                'flex items-center gap-2 rounded-full px-3.5 py-2 text-[13px] font-semibold',
                index === 0 ? 'bg-[#162238] text-white' : 'bg-white text-[#4b5466] shadow-[0_0_0_1px_#e7e9ee]',
              )}
            >
              {filter.label}
              <span className={cn('text-[12px]', index === 0 ? 'text-white/60' : 'text-[#98a0ad]')}>{filter.count}</span>
            </span>
          ))}
          <span className="ml-auto flex items-center gap-2 text-[13px] font-semibold text-[#68707f]">
            <SlidersHorizontal size={15} /> Filters
          </span>
        </div>

        <div className="mt-5 flex min-h-0 flex-1 gap-5">
          <section className="min-w-0 flex-1 rounded-t-[16px] bg-white shadow-[0_0_0_1px_#eceef2]">
            <div className="grid grid-cols-[100px_1fr_150px_110px_80px] px-5 py-3 text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#98a0ad]">
              <span>Case</span>
              <span>Worker</span>
              <span>Program</span>
              <span>Status</span>
              <span className="text-right">Updated</span>
            </div>
            <ul>
              {CASES.map((item, index) => (
                <li
                  key={item.id}
                  className={cn(
                    'grid grid-cols-[100px_1fr_150px_110px_80px] items-center border-t border-[#f1f2f5] px-5 py-[11px] text-[13px]',
                    index === 0 && 'bg-[#f5f7fb] shadow-[inset_3px_0_0_#162238]',
                  )}
                >
                  <span className="font-semibold tabular-nums text-[#274472]">{item.id}</span>
                  <span className="flex items-center gap-2.5 font-semibold">
                    <Avatar name={item.name} size={28} tone={index} />
                    {item.name}
                  </span>
                  <span className="text-[#4b5466]">{item.program}</span>
                  <StatusBadge tone={STATUS[item.status] ?? 'slate'} label={item.status} />
                  <span className="text-right text-[#68707f]">{item.updated}</span>
                </li>
              ))}
            </ul>
          </section>

          <aside className="w-[280px] shrink-0 rounded-t-[16px] bg-white p-5 shadow-[0_0_0_1px_#eceef2,0_20px_40px_-24px_rgb(16_25_43/0.3)]">
            <div className="flex items-center gap-3">
              <Avatar name="Jordan Smith" size={44} />
              <div className="leading-tight">
                <p className="text-[16px] font-bold">Jordan Smith</p>
                <p className="text-[12px] text-[#68707f]">Case WC-10421 · Job placement</p>
              </div>
            </div>
            <p className="mt-6 text-[12px] font-bold uppercase tracking-[0.08em] text-[#98a0ad]">Case status</p>
            <ol className="mt-3">
              {STEPS.map((step, index) => (
                <li key={step.label} className="relative flex gap-3 pb-5 last:pb-0">
                  {index < STEPS.length - 1 && (
                    <span className="absolute left-[13px] top-7 h-[calc(100%-24px)] w-[2px] rounded-full bg-[#162238]" />
                  )}
                  <span
                    className={cn(
                      'relative grid size-7 shrink-0 place-items-center rounded-full text-[12px] font-bold',
                      index < 3 ? 'bg-[#162238] text-white' : 'bg-white text-[#162238] shadow-[0_0_0_2px_#162238]',
                    )}
                  >
                    {index < 3 ? <Check size={14} strokeWidth={2.6} /> : 4}
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[13.5px] font-semibold">{step.label}</span>
                    <span className="block text-[12px] text-[#68707f]">{step.date}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-6 rounded-[12px] bg-[#efe9df] p-4">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#8e7f6b]">Next action</p>
              <p className="mt-1 text-[13.5px] font-semibold">Verify employment details</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
