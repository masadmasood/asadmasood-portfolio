import { BriefcaseBusiness, ChevronRight, GraduationCap, HandHelping, Menu, Search, TriangleAlert, UserRoundCheck } from 'lucide-react'
import PhoneStatusBar from './phone-status-bar'
import { WC_FONT } from './worker-connect-header'

const LINKS = [
  { icon: BriefcaseBusiness, label: 'Find a job' },
  { icon: GraduationCap, label: 'Training programs' },
  { icon: HandHelping, label: 'Support services' },
  { icon: UserRoundCheck, label: 'My applications' },
]

/** Mobile portal: masthead, search first, then plain service links. */
export default function WorkerConnectMobile() {
  return (
    <div className="flex h-full flex-col bg-white text-[#1b1b1b]" style={WC_FONT}>
      <PhoneStatusBar />
      <div className="flex items-center justify-between border-b border-[#dfe1e2] px-5 pb-3 pt-1">
        <span className="flex items-center gap-2">
          <span className="grid size-8 place-items-center rounded-full border-[3px] border-[#162e51] text-[10px] font-bold text-[#162e51]">
            WC
          </span>
          <span className="text-[17px] font-bold text-[#162e51]">Worker Connect</span>
        </span>
        <span className="flex items-center gap-1 rounded-[4px] bg-[#162e51] px-2.5 py-1.5 text-[12px] font-semibold text-white">
          <Menu size={15} /> Menu
        </span>
      </div>
      <div className="bg-[#e7f2f8] px-5 py-5">
        <p className="text-[21px] font-bold leading-tight text-[#162e51]">Find work, training and support.</p>
        <div className="mt-3 flex">
          <span className="flex-1 rounded-l-[4px] border-2 border-r-0 border-[#565c65] bg-white px-3 py-2.5 text-[13px] text-[#71767a]">
            Search
          </span>
          <span className="grid place-items-center rounded-r-[4px] bg-[#005ea2] px-4 text-white">
            <Search size={17} strokeWidth={2.5} />
          </span>
        </div>
      </div>
      <div className="mx-5 mt-4 flex gap-2.5 border-l-[5px] border-[#ffbe2e] bg-[#faf3d1] p-3 text-[12.5px] leading-snug">
        <TriangleAlert size={16} className="mt-0.5 shrink-0" />
        Service centers close early on Friday, April 25.
      </div>
      <ul className="mx-5 mt-4 border-t border-[#dfe1e2]">
        {LINKS.map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-3 border-b border-[#dfe1e2] py-4 text-[15px] font-semibold text-[#162e51]">
            <Icon size={20} strokeWidth={1.8} />
            <span className="flex-1">{label}</span>
            <ChevronRight size={18} className="text-[#005ea2]" />
          </li>
        ))}
      </ul>
      <p className="mx-5 mt-auto mb-9 text-[12.5px] text-[#3d4551]">
        Need help? <span className="font-semibold text-[#005ea2] underline">Contact a career advisor</span>
      </p>
    </div>
  )
}
