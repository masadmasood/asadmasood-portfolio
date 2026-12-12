import {
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardList,
  CodeXml,
  Database,
  GraduationCap,
  LayoutDashboard,
  Map,
  MessagesSquare,
  Palette,
  Search,
} from 'lucide-react'
import { cn } from '@/lib/cn'
import AppSidebar from './app-sidebar'
import Avatar from './avatar'

// Illustrative placeholder content: not a screenshot of the live product.
const MATCHES = [
  { icon: CodeXml, name: 'Software Engineering', note: 'Strong analytical and technical profile', score: 94 },
  { icon: Database, name: 'Data Science', note: 'High pattern recognition and statistics interest', score: 89 },
  { icon: Palette, name: 'Product Design', note: 'Creative problem solving with user empathy', score: 81 },
]
const TRAITS = [
  { name: 'Analytical', value: 92 },
  { name: 'Technical', value: 86 },
  { name: 'Creative', value: 71 },
  { name: 'Social', value: 64 },
]
const ROADMAP = ['Explore interests', 'Build core skills', 'Gain experience', 'Apply with confidence']

/** VCCS student dashboard: ranked degree matches, aptitude profile and roadmap. */
export default function VccsDesktop() {
  return (
    <div className="flex h-full bg-[#f5f6f8] font-sans text-[#162238]">
      <AppSidebar
        brand={
          <>
            <span className="block text-[24px] font-bold tracking-[-0.02em]">VCCS</span>
            <span className="block text-[11.5px] text-white/55">Virtual Career Counselling</span>
          </>
        }
        items={[
          { label: 'Dashboard', icon: LayoutDashboard },
          { label: 'Assessment', icon: ClipboardList },
          { label: 'Degree Matches', icon: GraduationCap },
          { label: 'Roadmap', icon: Map },
          { label: 'Consultations', icon: MessagesSquare },
        ]}
        active={0}
        footer={
          <div className="flex items-center gap-3 rounded-[12px] bg-white/[0.06] p-3">
            <Avatar name="Ayesha Khan" size={34} tone={2} />
            <div className="leading-tight">
              <p className="text-[13px] font-semibold">Ayesha Khan</p>
              <p className="text-[11.5px] text-white/55">Intermediate, Pre-Engineering</p>
            </div>
          </div>
        }
      />
      <div className="flex-1 px-9 pt-7">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-[14px] text-[#68707f]">Good evening, Ayesha</p>
            <h1 className="mt-1 text-[28px] font-bold tracking-[-0.025em]">Your career report is ready</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-[230px] items-center gap-2 rounded-full bg-white px-4 text-[13px] text-[#98a0ad] shadow-[0_0_0_1px_#e7e9ee]">
              <Search size={15} /> Search degrees, careers
            </span>
            <span className="grid size-10 place-items-center rounded-full bg-white shadow-[0_0_0_1px_#e7e9ee]">
              <Bell size={16} />
            </span>
          </div>
        </header>

        <div className="mt-7 grid grid-cols-3 gap-5">
          <section className="col-span-2 rounded-[18px] bg-white p-6 shadow-[0_1px_2px_rgb(16_25_43/0.04),0_0_0_1px_#eceef2]">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[17px] font-bold">Top degree matches</h2>
              <span className="text-[12.5px] font-semibold text-[#274472]">View all 12</span>
            </div>
            <ul className="mt-4 divide-y divide-[#eff1f4]">
              {MATCHES.map(({ icon: Icon, name, note, score }) => (
                <li key={name} className="flex items-center gap-4 py-[14px]">
                  <span className="grid size-11 place-items-center rounded-[12px] bg-[#eef2f8] text-[#274472]">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <div className="flex-1">
                    <p className="text-[15px] font-semibold">{name}</p>
                    <p className="text-[12.5px] text-[#68707f]">{note}</p>
                  </div>
                  <div className="w-[150px]">
                    <p className="text-right text-[12.5px] font-bold text-[#1f7a4a]">{score}% match</p>
                    <div className="mt-1.5 h-[6px] rounded-full bg-[#eef0f3]">
                      <div className="h-full rounded-full bg-[#162238]" style={{ width: `${score}%` }} />
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-[#a3a9b3]" />
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[18px] bg-white p-6 shadow-[0_1px_2px_rgb(16_25_43/0.04),0_0_0_1px_#eceef2]">
            <h2 className="text-[17px] font-bold">Aptitude profile</h2>
            <div className="mt-4 flex items-center gap-4">
              <svg viewBox="0 0 80 80" className="size-[84px] -rotate-90">
                <circle cx="40" cy="40" r="33" fill="none" stroke="#eef0f3" strokeWidth="8" />
                <circle
                  cx="40"
                  cy="40"
                  r="33"
                  fill="none"
                  stroke="#1f9d63"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray="182 208"
                />
              </svg>
              <div>
                <p className="text-[30px] font-bold leading-none tracking-[-0.03em]">88%</p>
                <p className="mt-1 text-[12.5px] text-[#68707f]">Overall aptitude</p>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {TRAITS.map((trait) => (
                <li key={trait.name}>
                  <div className="flex justify-between text-[12.5px]">
                    <span className="font-medium">{trait.name}</span>
                    <span className="text-[#68707f]">{trait.value}</span>
                  </div>
                  <div className="mt-1 h-[5px] rounded-full bg-[#eef0f3]">
                    <div className="h-full rounded-full bg-[#8e7f6b]" style={{ width: `${trait.value}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="col-span-2 rounded-[18px] bg-white p-6 shadow-[0_1px_2px_rgb(16_25_43/0.04),0_0_0_1px_#eceef2]">
            <h2 className="text-[17px] font-bold">Your 4-step roadmap</h2>
            <ol className="mt-5 grid grid-cols-4 gap-3">
              {ROADMAP.map((step, index) => (
                <li key={step} className="relative">
                  <div className="flex items-center">
                    <span
                      className={cn(
                        'grid size-8 shrink-0 place-items-center rounded-full text-[13px] font-bold',
                        index === 0 ? 'bg-[#1f9d63] text-white' : index === 1 ? 'bg-[#162238] text-white' : 'bg-[#eef0f3] text-[#68707f]',
                      )}
                    >
                      {index === 0 ? <Check size={15} strokeWidth={2.6} /> : index + 1}
                    </span>
                    {index < ROADMAP.length - 1 && (
                      <span className={cn('ml-2 h-[2px] flex-1 rounded-full', index === 0 ? 'bg-[#1f9d63]' : 'bg-[#eef0f3]')} />
                    )}
                  </div>
                  <p className="mt-3 text-[13.5px] font-semibold">{step}</p>
                  <p className="text-[12px] text-[#68707f]">{index === 0 ? 'Completed' : index === 1 ? 'In progress' : 'Up next'}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="rounded-[18px] bg-[#162238] p-6 text-white">
            <p className="flex items-center gap-2 text-[12.5px] text-white/60">
              <CalendarDays size={14} /> Next consultation
            </p>
            <p className="mt-3 text-[19px] font-bold leading-snug">Thursday, 14 Nov · 4:00 PM</p>
            <div className="mt-4 flex items-center gap-3">
              <Avatar name="Sara Malik" size={30} tone={1} />
              <p className="text-[13px] text-white/75">Career counsellor</p>
            </div>
            <span className="mt-5 flex h-9 items-center justify-center rounded-full bg-white text-[13px] font-semibold text-[#162238]">
              Join session
            </span>
          </section>
        </div>
      </div>
    </div>
  )
}
