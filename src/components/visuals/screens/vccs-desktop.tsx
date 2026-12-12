import { ArrowUpRight, Bell, Search } from 'lucide-react'
import { areaPaths, VCCS_FONT } from './vccs-chart'
import VccsSidebar from './vccs-sidebar'

const STATS = [
  { label: 'Assessments completed', value: '3 / 3', note: 'All sections done' },
  { label: 'Career match score', value: '88%', note: '+6% since retake' },
  { label: 'Recommended degrees', value: '12', note: 'Across 4 fields' },
  { label: 'Counselling sessions', value: '2', note: 'Next: Thu 4:00 PM' },
]

const APTITUDE = [
  { label: 'Analytical', value: 92 },
  { label: 'Technical', value: 86 },
  { label: 'Numerical', value: 78 },
  { label: 'Creative', value: 71 },
  { label: 'Verbal', value: 66 },
  { label: 'Social', value: 58 },
]

const PROGRESS = [42, 48, 46, 58, 63, 61, 72, 78, 84, 88]

const MATCHES = [
  { name: 'BS Software Engineering', match: 94 },
  { name: 'BS Data Science', match: 89 },
  { name: 'BS Computer Science', match: 87 },
]

/** VCCS dashboard: light grey stat cards, an aptitude bar chart and a progress area chart. */
export default function VccsDesktop() {
  const chart = areaPaths(PROGRESS, 420, 150, 100)
  return (
    <div className="flex h-full bg-white text-[#0f172a]" style={VCCS_FONT}>
      <VccsSidebar active={0} />
      <main className="flex min-w-0 flex-1 flex-col px-7 pt-5">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-[22px] font-bold tracking-[-0.02em]">Welcome back, Ayesha</h1>
            <p className="mt-0.5 text-[13px] text-[#64748b]">Your career report was updated today.</p>
          </div>
          <div className="flex items-center gap-4 text-[#475569]">
            <span className="flex w-[240px] items-center gap-2 rounded-lg border border-[#e2e8f0] px-3 py-2 text-[12.5px] text-[#94a3b8]">
              <Search size={15} /> Search
            </span>
            <Bell size={18} />
            <span className="grid size-9 place-items-center rounded-full bg-[#1e293b] text-[12px] font-semibold text-white">AK</span>
          </div>
        </header>

        <section className="mt-5 grid grid-cols-4 gap-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-[#f1f5f9] p-4">
              <p className="text-[12px] font-medium text-[#64748b]">{stat.label}</p>
              <p className="mt-2 text-[26px] font-bold tracking-[-0.02em]">{stat.value}</p>
              <p className="mt-1 text-[11.5px] text-[#64748b]">{stat.note}</p>
            </div>
          ))}
        </section>

        <section className="mt-4 grid grid-cols-[1.15fr_1fr] gap-4">
          <div className="rounded-xl bg-[#f1f5f9] p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-semibold">Aptitude by area</h2>
              <span className="rounded-md bg-white px-2 py-1 text-[11px] font-medium text-[#475569]">Latest report</span>
            </div>
            <div className="mt-4 flex h-[170px] items-end gap-5 border-b border-[#cbd5e1] px-2">
              {APTITUDE.map((item) => (
                <div key={item.label} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-[11px] font-semibold text-[#334155]">{item.value}</span>
                  <span
                    className="w-full rounded-t-md bg-[#1e293b]"
                    style={{ height: item.value * 1.4, opacity: 0.45 + item.value / 180 }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex gap-5 px-2">
              {APTITUDE.map((item) => (
                <span key={item.label} className="flex-1 text-center text-[11px] text-[#64748b]">
                  {item.label}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[#f1f5f9] p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-semibold">Match score over time</h2>
              <span className="text-[12px] font-semibold text-[#16a34a]">+46%</span>
            </div>
            <svg viewBox="0 0 420 170" className="mt-4 h-[196px] w-full overflow-visible">
              <defs>
                <linearGradient id="vccs-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#1e293b" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0, 50, 100, 150].map((y) => (
                <line key={y} x1="0" x2="420" y1={y} y2={y} stroke="#cbd5e1" strokeDasharray="3 4" />
              ))}
              <path d={chart.area} fill="url(#vccs-area)" />
              <path d={chart.line} fill="none" stroke="#1e293b" strokeWidth="2.5" />
              {chart.points.slice(-1).map(([x, y]) => (
                <circle key={x} cx={x} cy={y} r="5" fill="#fff" stroke="#1e293b" strokeWidth="2.5" />
              ))}
            </svg>
          </div>
        </section>

        <section className="mt-4 grid grid-cols-[1.15fr_1fr] gap-4">
          <div className="rounded-xl bg-[#f1f5f9] p-5">
            <h2 className="text-[14px] font-semibold">Top degree matches</h2>
            <ul className="mt-3 space-y-3">
              {MATCHES.map((item) => (
                <li key={item.name} className="flex items-center gap-4 text-[13px]">
                  <span className="w-[190px] font-medium">{item.name}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#e2e8f0]">
                    <span className="block h-full rounded-full bg-[#1e293b]" style={{ width: `${item.match}%` }} />
                  </span>
                  <span className="w-10 text-right font-semibold">{item.match}%</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-between rounded-xl bg-[#1e293b] p-5 text-white">
            <p className="text-[12px] font-medium text-white/60">Career Report · April</p>
            <p className="text-[18px] font-semibold leading-snug">Strong fit for software and data careers.</p>
            <span className="flex w-fit items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-[12px] font-semibold text-[#1e293b]">
              View full report <ArrowUpRight size={14} />
            </span>
          </div>
        </section>
      </main>
    </div>
  )
}
