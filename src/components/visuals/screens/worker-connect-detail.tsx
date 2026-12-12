import { ArrowLeft, Check, CircleCheck, FileText, Pencil, UserRound } from 'lucide-react'
import WorkerConnectSidebar from './worker-connect-sidebar'
import Avatar from './avatar'
import StatusBadge from './status-badge'

// Illustrative placeholder content: case data is invented (the platform is under NDA).
const STEPS = [
  { label: 'Intake', date: 'Apr 3' },
  { label: 'Review', date: 'Apr 8' },
  { label: 'Assigned', date: 'Apr 15' },
  { label: 'Active', date: 'Apr 22' },
]
const ACTIVITY = [
  { icon: CircleCheck, title: 'Case moved to Active', by: 'Case coordinator', when: 'Apr 22 · 10:24 AM' },
  { icon: UserRound, title: 'Assigned to coordinator', by: 'System', when: 'Apr 15 · 2:17 PM' },
  { icon: FileText, title: 'Case reviewed', by: 'Supervisor', when: 'Apr 8 · 9:03 AM' },
]
const FIELDS = [
  { label: 'Employer', value: 'Northside Logistics' },
  { label: 'Employment status', value: 'Full-time' },
  { label: 'Job title', value: 'Customer Support Specialist' },
  { label: 'Start date', value: '04/28/2025' },
]

/** Case detail: status stepper, audit trail and employment details. */
export default function WorkerConnectDetail() {
  return (
    <div className="flex h-full bg-[#f5f6f8] font-sans text-[#162238]">
      <WorkerConnectSidebar active={2} />
      <div className="flex-1 px-9 pt-6">
        <p className="flex items-center gap-2 text-[13px] font-semibold text-[#68707f]">
          <ArrowLeft size={15} /> Back to cases
        </p>
        <header className="mt-4 flex items-center gap-4">
          <Avatar name="Jordan Smith" size={56} />
          <div className="flex-1">
            <h1 className="text-[26px] font-bold tracking-[-0.025em]">Jordan Smith</h1>
            <p className="mt-0.5 flex items-center gap-3 text-[13px] text-[#68707f]">
              Case WC-10421 <StatusBadge tone="green" label="Active" /> <StatusBadge tone="blue" label="Job placement" />
            </p>
          </div>
          <span className="flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[13.5px] font-semibold shadow-[0_0_0_1px_#d9dde4]">
            <Pencil size={14} /> Edit profile
          </span>
        </header>

        <section className="mt-6 rounded-[16px] bg-white px-8 py-6 shadow-[0_0_0_1px_#eceef2]">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#98a0ad]">Case status</p>
          <ol className="mt-5 flex items-start">
            {STEPS.map((step, index) => (
              <li key={step.label} className="flex flex-1 items-start last:flex-none">
                <span className="flex w-[70px] flex-col items-center gap-2 text-center">
                  <span className="grid size-8 place-items-center rounded-full bg-[#162238] text-white">
                    {index < 3 ? <Check size={15} strokeWidth={2.6} /> : <span className="text-[13px] font-bold">4</span>}
                  </span>
                  <span className="text-[13.5px] font-semibold leading-tight">{step.label}</span>
                  <span className="-mt-1.5 text-[12px] text-[#68707f]">{step.date}</span>
                </span>
                {index < STEPS.length - 1 && <span className="mt-4 h-[2px] flex-1 rounded-full bg-[#162238]" />}
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-5 grid grid-cols-[1fr_1.15fr] gap-5">
          <section className="rounded-[16px] bg-white p-6 shadow-[0_0_0_1px_#eceef2]">
            <p className="text-[15px] font-bold">Case activity</p>
            <ul className="mt-4 space-y-4">
              {ACTIVITY.map(({ icon: Icon, title, by, when }) => (
                <li key={title} className="flex gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#eef2f8] text-[#274472]">
                    <Icon size={16} strokeWidth={1.9} />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[13.5px] font-semibold">{title}</span>
                    <span className="mt-0.5 block text-[12px] text-[#68707f]">
                      {by} · {when}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-[16px] bg-white p-6 shadow-[0_0_0_1px_#eceef2]">
            <p className="text-[15px] font-bold">Employment details</p>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3.5">
              {FIELDS.map((field) => (
                <div key={field.label}>
                  <p className="text-[12px] font-medium text-[#68707f]">{field.label}</p>
                  <p className="mt-1 rounded-[9px] px-3 py-2 text-[13px] font-medium shadow-[0_0_0_1px_#e4e7ec]">{field.value}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 rounded-[10px] bg-[#e3f4ea] px-3 py-2.5 text-[12.5px] font-semibold text-[#1f7a4a]">
              <CircleCheck size={15} /> Employment verified with the employer
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
