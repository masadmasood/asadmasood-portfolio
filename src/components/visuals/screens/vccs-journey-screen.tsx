import { CalendarDays, Check, ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/cn'
import PhoneStatusBar from './phone-status-bar'
import { VCCS_FONT } from './vccs-chart'

const INK = 'text-[#0f172a]'

function Header({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 px-5 pt-1">
      <ChevronLeft size={22} className="text-[#475569]" />
      <span className="text-[16px] font-semibold">{title}</span>
    </div>
  )
}

/** The VCCS phone at each step of the student journey (0 Discover … 4 Consult). */
export default function VccsJourneyScreen({ step }: { step: number }) {
  return (
    <div className={cn('flex h-full flex-col bg-white', INK)} style={VCCS_FONT}>
      <PhoneStatusBar />
      {step === 0 && (
        <div className="flex flex-1 flex-col px-6 pt-6">
          <span className="grid size-11 place-items-center rounded-xl bg-[#1e293b] text-[16px] font-bold text-white">V</span>
          <p className="mt-8 text-[30px] font-bold leading-[1.1] tracking-[-0.02em]">Find the degree that truly fits you.</p>
          <p className="mt-4 text-[15px] leading-relaxed text-[#64748b]">
            An AI-guided assessment of your aptitude and interests, explained in plain language.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-2">
            {[
              ['120', 'questions'],
              ['300+', 'degrees'],
              ['15 min', 'to finish'],
            ].map(([value, label]) => (
              <div key={label} className="rounded-xl bg-[#f1f5f9] px-2 py-3 text-center">
                <p className="text-[17px] font-bold">{value}</p>
                <p className="text-[11px] text-[#64748b]">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-7 space-y-3">
            {['Answer short questions about you', 'See degrees ranked by fit', 'Talk it through with a counsellor'].map((text, index) => (
              <div key={text} className="flex items-center gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#f1f5f9] text-[12px] font-bold">{index + 1}</span>
                <span className="text-[14px] text-[#334155]">{text}</span>
              </div>
            ))}
          </div>
          <span className="mb-10 mt-auto rounded-xl bg-[#1e293b] py-4 text-center text-[15px] font-semibold text-white">
            Start free assessment
          </span>
        </div>
      )}
      {step === 1 && (
        <div className="flex flex-1 flex-col">
          <Header title="Your profile" />
          <div className="mx-5 mt-4 h-1.5 overflow-hidden rounded-full bg-[#e2e8f0]">
            <span className="block h-full w-2/5 rounded-full bg-[#1e293b]" />
          </div>
          <div className="space-y-5 px-5 pt-6">
            {[
              ['Full name', 'Ayesha Khan'],
              ['City', 'Lahore'],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-[12.5px] font-medium text-[#64748b]">{label}</p>
                <p className="mt-1.5 rounded-xl border border-[#e2e8f0] px-4 py-3 text-[15px]">{value}</p>
              </div>
            ))}
            <div>
              <p className="text-[12.5px] font-medium text-[#64748b]">Intermediate group</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {['Pre-Engineering', 'Pre-Medical', 'ICS', 'Commerce'].map((option, index) => (
                  <span
                    key={option}
                    className={cn(
                      'rounded-full px-3.5 py-2 text-[13px] font-medium',
                      index === 0 ? 'bg-[#1e293b] text-white' : 'bg-[#f1f5f9] text-[#334155]',
                    )}
                  >
                    {option}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <span className="mx-5 mb-10 mt-auto rounded-xl bg-[#1e293b] py-4 text-center text-[15px] font-semibold text-white">Continue</span>
        </div>
      )}
      {step === 2 && (
        <div className="flex flex-1 flex-col">
          <Header title="Interests · 14 of 40" />
          <div className="mx-5 mt-4 h-1.5 overflow-hidden rounded-full bg-[#e2e8f0]">
            <span className="block h-full w-[35%] rounded-full bg-[#1e293b]" />
          </div>
          <p className="px-5 pt-7 text-[21px] font-bold leading-snug">Which would you enjoy most on a free afternoon?</p>
          <div className="space-y-3 px-5 pt-6">
            {['Building an app or website', 'Finding patterns in data', 'Designing a poster', 'Helping a friend with a problem'].map(
              (option, index) => (
                <div
                  key={option}
                  className={cn(
                    'flex items-center justify-between rounded-xl border px-4 py-3.5 text-[14.5px]',
                    index === 0 ? 'border-[#1e293b] bg-[#f8fafc] font-semibold' : 'border-[#e2e8f0]',
                  )}
                >
                  {option}
                  {index === 0 && (
                    <span className="grid size-5 place-items-center rounded-full bg-[#1e293b] text-white">
                      <Check size={12} strokeWidth={3} />
                    </span>
                  )}
                </div>
              ),
            )}
          </div>
        </div>
      )}
      {step === 3 && (
        <div className="flex flex-1 flex-col">
          <Header title="Your career report" />
          <div
            className="mx-auto mt-8 grid size-[150px] place-items-center rounded-full"
            style={{ background: 'conic-gradient(#1e293b 0 88%, #e2e8f0 88% 100%)' }}
          >
            <div className="grid size-[124px] place-items-center rounded-full bg-white text-center">
              <span>
                <span className="block text-[34px] font-bold leading-none">88%</span>
                <span className="text-[12px] text-[#64748b]">overall fit</span>
              </span>
            </div>
          </div>
          <ul className="mx-5 mt-8 space-y-3">
            {[
              ['Software Engineering', 94],
              ['Data Science', 89],
              ['Computer Science', 87],
            ].map(([name, value]) => (
              <li key={name} className="flex items-center justify-between rounded-xl bg-[#f1f5f9] px-4 py-3 text-[14px]">
                <span className="font-medium">{name}</span>
                <span className="font-bold">{value}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {step === 4 && (
        <div className="flex flex-1 flex-col">
          <Header title="Book a counsellor" />
          <div className="mx-5 mt-5 flex items-center gap-3 rounded-xl bg-[#f1f5f9] p-3.5">
            <span className="grid size-11 place-items-center rounded-full bg-[#1e293b] text-[13px] font-semibold text-white">SR</span>
            <span className="leading-tight">
              <span className="block text-[14.5px] font-semibold">Sara Rehman</span>
              <span className="text-[12px] text-[#64748b]">Career counsellor · 30 min</span>
            </span>
          </div>
          <p className="mx-5 mt-6 flex items-center gap-2 text-[13px] font-semibold">
            <CalendarDays size={15} /> April
          </p>
          <div className="mx-5 mt-3 grid grid-cols-5 gap-2 text-center">
            {['Mon 21', 'Tue 22', 'Wed 23', 'Thu 24', 'Fri 25'].map((day, index) => (
              <span
                key={day}
                className={cn('rounded-xl py-2.5 text-[12px] font-medium', index === 3 ? 'bg-[#1e293b] text-white' : 'bg-[#f1f5f9]')}
              >
                {day}
              </span>
            ))}
          </div>
          <div className="mx-5 mt-4 grid grid-cols-3 gap-2 text-center text-[13px] font-medium">
            {['11:00', '2:30', '4:00', '5:30'].map((time) => (
              <span
                key={time}
                className={cn(
                  'rounded-xl border py-2.5',
                  time === '4:00' ? 'border-[#1e293b] bg-[#f8fafc] font-semibold' : 'border-[#e2e8f0]',
                )}
              >
                {time} PM
              </span>
            ))}
          </div>
          <span className="mx-5 mb-10 mt-auto rounded-xl bg-[#1e293b] py-4 text-center text-[15px] font-semibold text-white">
            Confirm Thu, 4:00 PM
          </span>
        </div>
      )}
    </div>
  )
}
