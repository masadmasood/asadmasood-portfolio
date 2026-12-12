import { ChevronDown, Globe, Landmark } from 'lucide-react'
import { cn } from '@/lib/cn'

const NAV = ['Home', 'Find Work', 'Training', 'Support Services', 'Employers', 'Help Center']

export const WC_FONT = { fontFamily: '"Public Sans", "Source Sans 3", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif' }

/** Government-portal masthead: utility strip, identity row and a navy primary navigation bar. */
export default function WorkerConnectHeader({ active }: { active: number }) {
  return (
    <header>
      <div className="flex items-center gap-2 bg-[#f0f0f0] px-10 py-1.5 text-[11px] text-[#1b1b1b]">
        <Landmark size={12} />
        A public workforce service
        <span className="flex items-center gap-1 text-[#005ea2] underline">
          Here&apos;s how you know <ChevronDown size={11} />
        </span>
      </div>
      <div className="flex items-center justify-between bg-white px-10 py-4">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full border-[3px] border-[#162e51] text-[13px] font-bold text-[#162e51]">
            WC
          </span>
          <span className="text-[22px] font-bold tracking-[-0.01em] text-[#162e51]">Worker Connect</span>
        </div>
        <div className="flex items-center gap-5 text-[13px] text-[#1b1b1b]">
          <span className="flex items-center gap-1.5">
            <Globe size={14} /> English <ChevronDown size={12} />
          </span>
          <span className="rounded-[4px] border-2 border-[#005ea2] px-4 py-1.5 font-semibold text-[#005ea2]">Sign in</span>
        </div>
      </div>
      <nav className="flex bg-[#162e51] px-10 text-[13.5px] font-semibold text-white">
        {NAV.map((item, index) => (
          <span
            key={item}
            className={cn('border-b-[3px] px-4 py-3', index === active ? 'border-[#ffbe2e]' : 'border-transparent text-white/85')}
          >
            {item}
          </span>
        ))}
      </nav>
    </header>
  )
}
