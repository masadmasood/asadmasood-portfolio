import { Download, Share2 } from 'lucide-react'
import { areaPaths, VCCS_FONT } from './vccs-chart'
import VccsSidebar from './vccs-sidebar'

const INTERESTS = [
  { code: 'I', label: 'Investigative', value: 88 },
  { code: 'R', label: 'Realistic', value: 74 },
  { code: 'C', label: 'Conventional', value: 63 },
  { code: 'A', label: 'Artistic', value: 57 },
  { code: 'E', label: 'Enterprising', value: 46 },
  { code: 'S', label: 'Social', value: 41 },
]

const DEGREES = [
  { name: 'BS Software Engineering', field: 'Computing', match: 94 },
  { name: 'BS Data Science', field: 'Computing', match: 89 },
  { name: 'BS Computer Science', field: 'Computing', match: 87 },
  { name: 'BS Electrical Engineering', field: 'Engineering', match: 81 },
  { name: 'BBA Business Analytics', field: 'Business', match: 76 },
]

const SKILLS = [30, 38, 35, 47, 52, 60, 58, 69, 74, 81]

/** Career report: a slate-800 summary band, an interest bar chart, ranked degrees and a skills area chart. */
export default function VccsDetail() {
  const chart = areaPaths(SKILLS, 360, 120, 100)
  return (
    <div className="flex h-full bg-white text-[#0f172a]" style={VCCS_FONT}>
      <VccsSidebar active={2} />
      <main className="flex min-w-0 flex-1 flex-col gap-4 px-7 pt-6">
        <section className="flex items-center justify-between rounded-xl bg-[#1e293b] px-6 py-5 text-white">
          <div>
            <p className="text-[12px] font-medium text-white/60">Career Report · Generated 18 Apr 2025</p>
            <h1 className="mt-1 text-[22px] font-bold tracking-[-0.02em]">Ayesha Khan</h1>
            <p className="mt-0.5 text-[13px] text-white/70">Intermediate (Pre-Engineering) · Lahore</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-[12px] text-white/60">Overall fit</p>
              <p className="text-[32px] font-bold leading-none">88%</p>
            </div>
            <span className="flex items-center gap-2 rounded-md bg-white/10 px-3 py-2 text-[12px] font-medium">
              <Share2 size={14} /> Share
            </span>
            <span className="flex items-center gap-2 rounded-md bg-white px-3 py-2 text-[12px] font-semibold text-[#1e293b]">
              <Download size={14} /> PDF
            </span>
          </div>
        </section>

        <section className="grid grid-cols-[1fr_1.1fr] gap-4">
          <div className="rounded-xl bg-[#f1f5f9] p-5">
            <h2 className="text-[14px] font-semibold">Interest profile</h2>
            <p className="text-[11.5px] text-[#64748b]">RIASEC areas, scored from 120 responses</p>
            <ul className="mt-4 space-y-3">
              {INTERESTS.map((item) => (
                <li key={item.code} className="flex items-center gap-3 text-[12.5px]">
                  <span className="grid size-7 place-items-center rounded-md bg-white text-[12px] font-bold">{item.code}</span>
                  <span className="w-[96px] text-[#334155]">{item.label}</span>
                  <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#e2e8f0]">
                    <span
                      className="block h-full rounded-full bg-[#1e293b]"
                      style={{ width: `${item.value}%`, opacity: 0.4 + item.value / 150 }}
                    />
                  </span>
                  <span className="w-8 text-right font-semibold">{item.value}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl bg-[#f1f5f9] p-5">
            <h2 className="text-[14px] font-semibold">Recommended degrees</h2>
            <p className="text-[11.5px] text-[#64748b]">Ranked by aptitude, interests and goals</p>
            <ul className="mt-3 divide-y divide-[#e2e8f0]">
              {DEGREES.map((degree, index) => (
                <li key={degree.name} className="flex items-center gap-3 py-2.5 text-[12.5px]">
                  <span className="w-5 font-semibold text-[#94a3b8]">{index + 1}</span>
                  <span className="flex-1">
                    <span className="block font-medium">{degree.name}</span>
                    <span className="text-[11px] text-[#64748b]">{degree.field}</span>
                  </span>
                  <span className="rounded-md bg-white px-2 py-1 text-[11.5px] font-semibold">{degree.match}%</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-xl bg-[#f1f5f9] p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] font-semibold">Skill readiness over the last 10 practice tests</h2>
            <span className="text-[12px] font-semibold text-[#16a34a]">Ready for entry tests</span>
          </div>
          <svg viewBox="0 0 360 120" preserveAspectRatio="none" className="mt-3 h-[110px] w-full">
            <defs>
              <linearGradient id="vccs-skill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#1e293b" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={chart.area} fill="url(#vccs-skill)" />
            <path d={chart.line} fill="none" stroke="#1e293b" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
        </section>
      </main>
    </div>
  )
}
