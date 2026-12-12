import { BriefcaseBusiness, ChevronRight, GraduationCap, HandHelping, Search, UserRoundCheck } from 'lucide-react'
import WorkerConnectHeader, { WC_FONT } from './worker-connect-header'

const SERVICES = [
  { icon: BriefcaseBusiness, title: 'Find a job', body: 'Search openings from verified local employers.' },
  { icon: GraduationCap, title: 'Training programs', body: 'Free courses and certifications near you.' },
  { icon: HandHelping, title: 'Support services', body: 'Childcare, transport and benefits guidance.' },
  { icon: UserRoundCheck, title: 'My applications', body: 'Track applications and appointments.' },
]

const UPDATES = [
  { date: 'Apr 22, 2025', title: 'New evening training cohorts open for registration' },
  { date: 'Apr 18, 2025', title: 'Hiring event: healthcare and hospitality employers' },
  { date: 'Apr 11, 2025', title: 'Updated eligibility guidance for support services' },
]

/** Portal home: a search-led landing page with service tiles, not a dashboard. */
export default function WorkerConnectDesktop() {
  return (
    <div className="flex h-full flex-col bg-white text-[#1b1b1b]" style={WC_FONT}>
      <WorkerConnectHeader active={0} />
      <section className="bg-[#e7f2f8] px-10 py-8">
        <h1 className="max-w-[640px] text-[30px] font-bold leading-tight text-[#162e51]">Find work, training and support in one place.</h1>
        <p className="mt-2 text-[15px] text-[#3d4551]">
          Connecting residents with employers, programs and the services that help them succeed.
        </p>
        <div className="mt-5 flex max-w-[760px]">
          <span className="flex flex-1 items-center gap-2 rounded-l-[4px] border-2 border-r-0 border-[#565c65] bg-white px-4 py-3 text-[14px] text-[#71767a]">
            Search jobs, training or services
          </span>
          <span className="flex items-center gap-2 rounded-r-[4px] bg-[#005ea2] px-6 text-[15px] font-semibold text-white">
            <Search size={17} strokeWidth={2.5} /> Search
          </span>
        </div>
        <p className="mt-3 text-[12.5px] text-[#3d4551]">
          Popular: <span className="text-[#005ea2] underline">Customer service</span> ·{' '}
          <span className="text-[#005ea2] underline">Warehouse</span> · <span className="text-[#005ea2] underline">Healthcare aide</span> ·{' '}
          <span className="text-[#005ea2] underline">IT support</span>
        </p>
      </section>

      <section className="grid grid-cols-4 gap-5 px-10 pt-7">
        {SERVICES.map(({ icon: Icon, title, body }) => (
          <div key={title} className="border-t-[5px] border-[#005ea2] bg-[#f9f9f9] p-5 shadow-[inset_0_0_0_1px_#dfe1e2]">
            <Icon size={26} strokeWidth={1.8} className="text-[#162e51]" />
            <p className="mt-3 text-[16px] font-bold text-[#162e51]">{title}</p>
            <p className="mt-1 text-[12.5px] leading-snug text-[#3d4551]">{body}</p>
            <p className="mt-3 flex items-center gap-1 text-[13px] font-semibold text-[#005ea2]">
              Get started <ChevronRight size={14} />
            </p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-[1.6fr_1fr] gap-8 px-10 pt-7">
        <div>
          <h2 className="border-b-2 border-[#162e51] pb-2 text-[17px] font-bold text-[#162e51]">Latest updates</h2>
          <ul>
            {UPDATES.map((update) => (
              <li key={update.title} className="flex gap-6 border-b border-[#dfe1e2] py-3 text-[13.5px]">
                <span className="w-[100px] shrink-0 text-[#71767a]">{update.date}</span>
                <span className="text-[#005ea2] underline">{update.title}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="border-l-[6px] border-[#ffbe2e] bg-[#faf3d1] p-5">
          <p className="text-[15px] font-bold">Need help with an application?</p>
          <p className="mt-1.5 text-[13px] leading-snug text-[#3d4551]">Visit a service center or book a call with a career advisor.</p>
          <p className="mt-3 text-[13px] font-semibold text-[#005ea2] underline">Find a service center</p>
        </div>
      </section>
    </div>
  )
}
