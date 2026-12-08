import { Code2, Compass, Layers, Rocket } from 'lucide-react'
import { process } from '@/data'
import { useState } from 'react'
import { useInViewOnce } from '@/hooks'
import Reveal from './Reveal'


// Desktop: smooth C1-continuous wave alternating UP -> DOWN -> UP,
// starting strictly at checkpoint 01 (150, 110) and ending strictly at checkpoint 04 (1050, 110).
const icons = [Compass, Layers, Code2, Rocket]

const D_PATH = 'M 150 110 C 225 14, 375 14, 450 110 S 675 206, 750 110 S 975 14, 1050 110'
const D_NODES = [150, 450, 750, 1050]

// Mobile: smooth vertical wave alternating RIGHT -> LEFT -> RIGHT,
// starting strictly at checkpoint 01 (36, 44) and ending strictly at checkpoint 04 (36, 464).
const M_PATH = 'M 36 44 C 76 74, 76 154, 36 184 S -4 294, 36 324 S 76 434, 36 464'
const M_NODES = [44, 184, 324, 464]

export default function Process() {
  const [ref, drawn] = useInViewOnce<HTMLDivElement>(0.25)
  const [hovered, setHovered] = useState<number | null>(null)
  const hoverProps = (i: number) => ({
    onMouseEnter: () => setHovered(i),
    onMouseLeave: () => setHovered(null),
  })
  const iconClass = (i: number) =>
    `grid place-items-center rounded-full transition-[background-color,color,transform,box-shadow] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
      hovered === i
        ? '-translate-y-1 bg-navy text-white shadow-[0_18px_34px_-14px_rgb(22_34_56/0.6)]'
        : 'bg-surface text-navy shadow-[0_14px_30px_-14px_rgb(22_34_56/0.45),0_0_0_1px_rgb(22_34_56/0.06)]'
    }`

  return (
    <section id="process" aria-labelledby="process-title" className="bg-canvas py-24 md:py-36">
      <div className="shell">
        <div className="max-w-[38rem]">
          <Reveal>
            <p className="t-eyebrow">My Process</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="process-title" className="t-h2 mt-4">
              From Idea to a Product People Can Use.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="t-lead mt-5 text-slate">
              Four deliberate stages with single-person accountability — from framing the workflow to shipping reliably
              in production.
            </p>
          </Reveal>
        </div>

        <div ref={ref} className={drawn ? 'is-drawn' : ''}>
          {/* Desktop continuous alternating curve */}
          <div className="mt-16 hidden md:block">
            <div className="relative mx-auto aspect-[1200/220] w-full">
              <svg viewBox="0 0 1200 220" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
                <path d={D_PATH} fill="none" stroke="var(--color-line)" strokeWidth="1.75" strokeLinecap="round" />
                <path
                  d={D_PATH}
                  pathLength={1}
                  className="wave-path"
                  fill="none"
                  stroke="var(--color-navy)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              {D_NODES.map((x, i) => {
                const Icon = icons[i]
                return (
                  <div
                    key={x}
                    className="wave-node absolute"
                    style={{ left: `${(x / 1200) * 100}%`, top: '50%', transitionDelay: `${220 + i * 380}ms` }}
                  >
                    <span {...hoverProps(i)} className="grid size-[4.25rem] cursor-default place-items-center rounded-full bg-canvas">
                      <span className={`size-14 ${iconClass(i)}`}>
                        <Icon size={22} strokeWidth={1.75} aria-hidden />
                      </span>
                    </span>
                  </div>
                )
              })}
            </div>

            <ol className="mt-8 grid grid-cols-4 gap-6">
              {process.map((s, i) => (
                <li
                  key={s.title}
                  {...hoverProps(i)}
                  className={`cursor-default rounded-3xl px-4 py-5 text-center transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    hovered === i ? 'bg-navy/[0.04] shadow-[0_0_0_1px_rgb(22_34_56/0.05)]' : ''
                  }`}
                >
                  <h3 className="text-[1.25rem] font-bold tracking-[-0.024em] text-navy">{s.title}</h3>
                  <p className="t-small mx-auto mt-2.5 max-w-[16rem] text-slate">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Mobile continuous vertical curve */}
          <div className="relative mt-12 h-[510px] md:hidden">
            <div className="absolute inset-y-0 left-3 w-[72px]">
              <svg viewBox="0 0 72 510" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
                <path d={M_PATH} fill="none" stroke="var(--color-line)" strokeWidth="1.75" strokeLinecap="round" />
                <path
                  d={M_PATH}
                  pathLength={1}
                  className="wave-path"
                  fill="none"
                  stroke="var(--color-navy)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              {M_NODES.map((y, i) => {
                const Icon = icons[i]
                return (
                  <div
                    key={y}
                    className="wave-node absolute"
                    style={{ left: '50%', top: `${(y / 510) * 100}%`, transitionDelay: `${200 + i * 320}ms` }}
                  >
                    <span {...hoverProps(i)} className="grid size-12 place-items-center rounded-full bg-canvas">
                      <span className={`size-10 ${iconClass(i)}`}>
                        <Icon size={17} strokeWidth={1.75} aria-hidden />
                      </span>
                    </span>
                  </div>
                )
              })}
            </div>

            <ol className="relative h-full">
              {process.map((s, i) => (
                <li
                  key={s.title}
                  {...hoverProps(i)}
                  className="absolute left-[6.75rem] right-0 -translate-y-1/2"
                  style={{ top: `${(M_NODES[i] / 510) * 100}%` }}
                >
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-navy">{s.title}</h3>
                  <p className="t-small mt-1 text-slate">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
