import { Code2, Lightbulb, PenTool, Rocket } from 'lucide-react'
import { process } from '@/data'
import { useInViewOnce } from '@/hooks'

const icons = [Lightbulb, PenTool, Code2, Rocket]

// Desktop: four semicircles (radius 150) alternate up, down, up, down across a 1200 x 300 box.
// Each step sits on the crest of its own semicircle.
const D_PATH = 'M 0 150 A 150 150 0 0 1 300 150 A 150 150 0 0 0 600 150 A 150 150 0 0 1 900 150 A 150 150 0 0 0 1200 150'
const D_NODES = [
  { x: 150, y: 0 },
  { x: 450, y: 300 },
  { x: 750, y: 0 },
  { x: 1050, y: 300 },
]

// Mobile: a slim vertical version. Semicircles (r 36) bulge right, left, right, left,
// joined by short straight runs so each step has room for its text.
const M_STEP = 150
const M_PATH = [0, 1, 2, 3]
  .map((i) => {
    const y = i * M_STEP
    return `${i === 0 ? 'M 36 0 ' : ''}L 36 ${y + 39} A 36 36 0 0 ${i % 2 === 0 ? 1 : 0} 36 ${y + 111} L 36 ${y + M_STEP}`
  })
  .join(' ')
const M_NODES = [0, 1, 2, 3].map((i) => ({ x: i % 2 === 0 ? 72 : 0, y: i * M_STEP + 75 }))

function Curve({ d, viewBox, width }: { d: string; viewBox: string; width: number }) {
  return (
    <svg viewBox={viewBox} className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
      <path d={d} fill="none" stroke="var(--color-line)" strokeWidth={width} />
      <path
        d={d}
        pathLength={1}
        className="wave-path"
        fill="none"
        stroke="var(--color-navy)"
        strokeWidth={width}
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function Process() {
  const [ref, drawn] = useInViewOnce<HTMLDivElement>(0.3)

  return (
    <section id="process" aria-labelledby="process-title" className="relative bg-porcelain py-28 md:py-40">
      <div className="shell">
        <div className="max-w-[40rem]">
          <h2 id="process-title" className="t-h2">
            My process
          </h2>
          <p className="t-lead mt-6">
            Four steps, one owner. The person who listens to the problem is the same person who ships the fix.
          </p>
        </div>

        <div ref={ref} className={drawn ? 'is-drawn' : ''}>
          {/* desktop */}
          <div className="hidden py-[11rem] md:block">
            <div className="relative mx-auto aspect-[4/1] w-full max-w-[1100px]">
              <Curve d={D_PATH} viewBox="0 0 1200 300" width={1.5} />
              {process.map((s, i) => {
                const n = D_NODES[i]
                const Icon = icons[i]
                const up = n.y === 0
                return (
                  <div key={s.title} className="absolute" style={{ left: `${(n.x / 1200) * 100}%`, top: `${(n.y / 300) * 100}%` }}>
                    {/* numeral inside the semicircle */}
                    <span
                      aria-hidden
                      className="absolute left-0 -translate-x-1/2 font-serif text-[clamp(3rem,5vw,4.75rem)] italic leading-none text-sky"
                      style={{ top: up ? '3.75rem' : '-7.5rem' }}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {/* checkpoint */}
                    <span
                      className="wave-node absolute left-0 top-0 grid size-16 place-items-center rounded-full border border-navy/10 bg-white text-navy shadow-[0_12px_30px_-12px_rgba(20,29,49,0.35)]"
                      style={{ transitionDelay: `${350 + i * 480}ms` }}
                    >
                      <Icon size={22} strokeWidth={1.6} aria-hidden />
                    </span>
                    {/* label outside the crest */}
                    <div
                      className={`absolute left-0 w-[15.5rem] -translate-x-1/2 text-center ${up ? 'bottom-12' : 'top-12'}`}
                    >
                      <h3 className="text-[1.5rem] font-semibold tracking-[-0.03em] text-navy">{s.title}</h3>
                      <p className="t-small mt-2">{s.body}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* mobile */}
          <div className="relative mt-14 h-[600px] md:hidden">
            <div className="absolute inset-y-0 left-6 w-[72px]">
              <Curve d={M_PATH} viewBox="0 0 72 600" width={1.5} />
              {M_NODES.map((n, i) => {
                const Icon = icons[i]
                return (
                  <span
                    key={i}
                    className="wave-node absolute grid size-11 place-items-center rounded-full border border-navy/10 bg-white text-navy shadow-[0_10px_24px_-12px_rgba(20,29,49,0.35)]"
                    style={{ left: `${(n.x / 72) * 100}%`, top: `${(n.y / 600) * 100}%`, transitionDelay: `${300 + i * 400}ms` }}
                  >
                    <Icon size={18} strokeWidth={1.6} aria-hidden />
                  </span>
                )
              })}
            </div>
            {process.map((s, i) => (
              <div
                key={s.title}
                className="absolute left-[8.5rem] right-0 -translate-y-1/2"
                style={{ top: `${(M_NODES[i].y / 600) * 100}%` }}
              >
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-navy">{s.title}</h3>
                <p className="t-small mt-1">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
