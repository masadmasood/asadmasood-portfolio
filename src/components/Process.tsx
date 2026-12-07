import { process } from '@/data'
import { useInViewOnce } from '@/hooks'

// Four nodes joined by semicircles that alternate up, down, up.
const R = 150
const NODES = [150, 450, 750, 1050]
const Y = 190
const H_PATH = `M 0 ${Y} L ${NODES[0]} ${Y} A ${R} ${R} 0 0 1 ${NODES[1]} ${Y} A ${R} ${R} 0 0 0 ${NODES[2]} ${Y} A ${R} ${R} 0 0 1 ${NODES[3]} ${Y} L 1200 ${Y}`

// Vertical version for small screens: bulges alternate right, left, right.
const VR = 70
const VX = 80
const VN = [40, 180, 320, 460]
const V_PATH = `M ${VX} 0 L ${VX} ${VN[0]} A ${VR} ${VR} 0 0 1 ${VX} ${VN[1]} A ${VR} ${VR} 0 0 0 ${VX} ${VN[2]} A ${VR} ${VR} 0 0 1 ${VX} ${VN[3]} L ${VX} 500`

export default function Process() {
  const [ref, drawn] = useInViewOnce<HTMLDivElement>(0.3)

  return (
    <section aria-labelledby="process-title" className="bg-cream py-28 md:py-44">
      <div className="shell">
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <h2 id="process-title" className="t-h2 text-navy md:col-span-6">
            My process
          </h2>
          <p className="t-lead max-w-[30rem] md:col-span-5 md:col-start-8 md:self-end">
            Four steps, one owner. The same person who listens to the problem is the one who ships the fix.
          </p>
        </div>

        <div ref={ref} className={drawn ? 'is-drawn' : ''}>
          {/* desktop wave */}
          <div className="relative mt-20 hidden md:block">
            <svg viewBox="0 0 1200 380" className="w-full overflow-visible" aria-hidden>
              <path d={H_PATH} fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
              <path
                d={H_PATH}
                pathLength={1}
                className="wave-path"
                fill="none"
                stroke="var(--color-brass)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {NODES.map((x, i) => (
                <g key={x} className="wave-node" style={{ transitionDelay: `${300 + i * 450}ms` }}>
                  <circle cx={x} cy={Y} r="34" fill="var(--color-cream)" stroke="var(--color-navy)" strokeWidth="1.5" />
                  <text
                    x={x}
                    y={Y + 6}
                    textAnchor="middle"
                    fill="var(--color-navy)"
                    style={{ font: '600 18px var(--font-sans)' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </text>
                </g>
              ))}
            </svg>
            <ol className="mt-6 grid grid-cols-4">
              {process.map((s) => (
                <li key={s.title} className="px-[2.5%] text-center">
                  <h3 className="text-[1.75rem] font-semibold tracking-[-0.03em] text-navy">{s.title}</h3>
                  <p className="t-small mx-auto mt-3 max-w-[16rem]">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* mobile wave */}
          <div className="mt-14 grid grid-cols-[160px_1fr] md:hidden">
            <svg viewBox="0 0 160 500" className="w-[160px] overflow-visible" aria-hidden>
              <path d={V_PATH} fill="none" stroke="var(--color-line)" strokeWidth="1.5" />
              <path
                d={V_PATH}
                pathLength={1}
                className="wave-path"
                fill="none"
                stroke="var(--color-brass)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {VN.map((y, i) => (
                <g key={y} className="wave-node" style={{ transitionDelay: `${300 + i * 400}ms` }}>
                  <circle cx={VX} cy={y} r="20" fill="var(--color-cream)" stroke="var(--color-navy)" strokeWidth="1.5" />
                  <text x={VX} y={y + 5} textAnchor="middle" fill="var(--color-navy)" style={{ font: '600 13px var(--font-sans)' }}>
                    {String(i + 1).padStart(2, '0')}
                  </text>
                </g>
              ))}
            </svg>
            <ol className="relative">
              {process.map((s, i) => (
                <li key={s.title} className="absolute left-0 right-0 -translate-y-[0.9rem]" style={{ top: `${(VN[i] / 500) * 100}%` }}>
                  <h3 className="text-xl font-semibold tracking-[-0.02em] text-navy">{s.title}</h3>
                  <p className="t-small mt-1">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
