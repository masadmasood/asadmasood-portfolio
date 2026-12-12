import { ArrowLeft, Check, CodeXml, Database, HeartHandshake, Palette } from 'lucide-react'
import { cn } from '@/lib/cn'

// Illustrative placeholder content: not a screenshot of the live product.
const PHASES = ['Profile', 'Interests', 'Aptitude', 'Report']
const OPTIONS = [
  { icon: CodeXml, label: 'Building an app or a website', selected: true },
  { icon: Database, label: 'Finding patterns in numbers and data', selected: false },
  { icon: Palette, label: 'Designing posters, visuals or layouts', selected: false },
  { icon: HeartHandshake, label: 'Helping a friend work through a problem', selected: false },
]

/** VCCS assessment: one question at a time with clear phase progress. */
export default function VccsDetail() {
  return (
    <div className="flex h-full flex-col bg-[linear-gradient(180deg,#f7f6f3,#eef1f6)] font-sans text-[#162238]">
      <header className="flex h-[76px] items-center justify-between border-b border-[#e7e9ee] bg-white px-10">
        <span className="text-[22px] font-bold tracking-[-0.02em]">VCCS</span>
        <ol className="flex items-center gap-3">
          {PHASES.map((phase, index) => (
            <li key={phase} className="flex items-center gap-3">
              <span
                className={cn(
                  'flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] font-semibold',
                  index === 0 && 'text-[#1f7a4a]',
                  index === 1 && 'bg-[#162238] text-white',
                  index > 1 && 'text-[#98a0ad]',
                )}
              >
                {index === 0 ? <Check size={14} strokeWidth={2.6} /> : <span className="text-[12px] opacity-70">{index + 1}</span>}
                {phase}
              </span>
              {index < PHASES.length - 1 && <span className="h-px w-8 bg-[#dfe2e8]" />}
            </li>
          ))}
        </ol>
        <span className="text-[13px] font-semibold text-[#68707f]">Save &amp; exit</span>
      </header>

      <div className="flex flex-1 items-center justify-center px-10">
        <div className="w-[780px] rounded-[24px] bg-white p-10 shadow-[0_30px_60px_-30px_rgb(16_25_43/0.25),0_0_0_1px_#eceef2]">
          <div className="flex items-center justify-between text-[13px]">
            <span className="font-bold uppercase tracking-[0.1em] text-[#8e7f6b]">Section 2 · Interests</span>
            <span className="font-semibold text-[#68707f]">Question 14 of 40</span>
          </div>
          <div className="mt-3 h-[6px] rounded-full bg-[#eef0f3]">
            <div className="h-full w-[35%] rounded-full bg-[#162238]" />
          </div>
          <h2 className="mt-8 text-[28px] font-bold leading-[1.2] tracking-[-0.025em]">
            Which of these would you most enjoy on a free afternoon?
          </h2>
          <p className="mt-2 text-[14.5px] text-[#68707f]">There are no right answers. Choose what feels most like you.</p>
          <ul className="mt-7 grid grid-cols-2 gap-4">
            {OPTIONS.map(({ icon: Icon, label, selected }) => (
              <li
                key={label}
                className={cn(
                  'flex items-center gap-4 rounded-[16px] p-5 text-[15px] font-semibold',
                  selected ? 'bg-[#f2f5fb] shadow-[0_0_0_2px_#162238]' : 'shadow-[0_0_0_1px_#e4e7ec]',
                )}
              >
                <span
                  className={cn(
                    'grid size-11 shrink-0 place-items-center rounded-[12px]',
                    selected ? 'bg-[#162238] text-white' : 'bg-[#f3f4f6] text-[#4b5466]',
                  )}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </span>
                {label}
              </li>
            ))}
          </ul>
          <div className="mt-9 flex items-center justify-between">
            <span className="flex items-center gap-2 text-[14px] font-semibold text-[#68707f]">
              <ArrowLeft size={16} /> Previous
            </span>
            <span className="flex h-11 items-center rounded-full bg-[#162238] px-7 text-[14px] font-semibold text-white">Continue</span>
          </div>
        </div>
      </div>
    </div>
  )
}
