import { useEffect, useRef, useState } from 'react'
import { BriefcaseBusiness, GraduationCap } from 'lucide-react'
import { education, experience } from '@/data'
import Reveal from './Reveal'
import SplitText from './SplitText'

type Tab = 'experience' | 'education'

const INTRO: Record<Tab, string> = {
  experience:
    'Remote engineering for teams in New York, Vancouver and beyond, from shipping production modules to owning full products.',
  education:
    'A computer science foundation built step by step, now deepened with a Master\'s in Software Engineering.',
}

const ACTIVE_DOT = 'border-navy bg-navy text-white shadow-[0_0_0_6px_rgb(22_34_56/0.09),0_10px_22px_-8px_rgb(22_34_56/0.55)]'
const DOT_CENTER = 22 // size-11 dot → 44px / 2
const IDLE_DOT = 'border-line bg-surface text-muted shadow-[0_6px_14px_-8px_rgb(22_34_56/0.25)]'

/**
 * Experience & Education behind one tab control (Experience active by default).
 * Both lists share one grid cell so switching crossfades in place — no height jump, no cut-off.
 * Scroll-activated checkpoints and the progressive rail are preserved.
 */
export default function Experience() {
  const [tab, setTab] = useState<Tab>('experience')
  const refs = { experience: useRef<HTMLOListElement>(null), education: useRef<HTMLOListElement>(null) }
  const fillRef = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(-1)
  const [railEnd, setRailEnd] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const list = refs[tab].current
      if (!list) return
      // checkpoints light up as soon as they are comfortably on screen (90% of the viewport)
      const mark = window.innerHeight * 0.9
      const rect = list.getBoundingClientRect()
      // the rail runs from the first icon's centre to the last icon's centre
      const items = list.querySelectorAll<HTMLElement>(':scope > li')
      const last = items[items.length - 1]
      const end = last ? last.offsetTop + DOT_CENTER : rect.height
      const length = Math.max(end - DOT_CENTER, 1)
      setRailEnd(end)
      // the rail fill is written directly (no React re-render on every scroll frame)
      const progress = Math.min(1, Math.max(0, (mark - rect.top - DOT_CENTER) / length))
      if (fillRef.current) fillRef.current.style.height = `${Math.round(progress * length)}px`
      let a = -1
      list.querySelectorAll<HTMLElement>('[data-dot]').forEach((d, i) => {
        if (d.getBoundingClientRect().top < mark) a = i
      })
      setActive(a)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab])

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      const next = tab === 'experience' ? 'education' : 'experience'
      setTab(next)
      document.getElementById(`tab-${next}`)?.focus()
    }
  }

  const panelClass = (key: Tab) =>
    `relative self-start [grid-area:1/1] transition-[opacity,transform,visibility] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
      tab === key ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0'
    }`

  const rail = (
    <>
      <span
        aria-hidden
        className="absolute left-[21.5px] w-px bg-line"
        style={{ top: DOT_CENTER, height: Math.max(railEnd - DOT_CENTER, 0) }}
      />
      <span ref={fillRef} aria-hidden className="absolute left-[21.5px] w-px bg-navy" style={{ top: DOT_CENTER, height: 0 }} />
    </>
  )

  return (
    <section id="experience" aria-labelledby="exp-title" className="relative z-10 bg-canvas py-24 md:py-36">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-0">
        <div className="md:col-span-5 md:pr-10">
          <div className="md:sticky md:top-28">
            <Reveal>
              <p className="t-eyebrow">Background</p>
            </Reveal>
            <SplitText id="exp-title" text="Experience & Education" className="t-h2 mt-4" />
            <Reveal delay={160}>
              {/* the intro line changes with the tab, crossfading in place */}
              <div className="mt-5 grid max-w-[24rem]">
                {(['experience', 'education'] as Tab[]).map((key) => (
                  <p
                    key={key}
                    aria-hidden={tab !== key}
                    className={`t-lead text-slate [grid-area:1/1] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                      tab === key ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'
                    }`}
                  >
                    {INTRO[key]}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={240}>
              <div
                role="tablist"
                aria-label="Career background"
                onKeyDown={onTabKeyDown}
                className="relative mt-8 inline-grid grid-cols-2 rounded-full bg-stone p-1"
              >
                {/* the pill drags across: its leading edge moves first, the trailing edge catches up */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-1 rounded-full bg-navy shadow-[0_6px_16px_-6px_rgb(22_34_56/0.5)] transition-[left,right] ease-[cubic-bezier(0.65,0,0.35,1)]"
                  style={
                    tab === 'education'
                      ? { left: '50%', right: 4, transitionDuration: '520ms, 380ms', transitionDelay: '110ms, 0ms' }
                      : { left: 4, right: '50%', transitionDuration: '380ms, 520ms', transitionDelay: '0ms, 110ms' }
                  }
                />
                {(['experience', 'education'] as Tab[]).map((key) => (
                  <button
                    key={key}
                    id={`tab-${key}`}
                    type="button"
                    role="tab"
                    aria-selected={tab === key}
                    aria-controls={`panel-${key}`}
                    tabIndex={tab === key ? 0 : -1}
                    onClick={() => setTab(key)}
                    className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                      tab === key ? 'text-white' : 'text-slate hover:text-navy'
                    }`}
                  >
                    {key === 'experience' ? (
                      <BriefcaseBusiness size={15} strokeWidth={1.85} aria-hidden />
                    ) : (
                      <GraduationCap size={15} strokeWidth={1.85} aria-hidden />
                    )}
                    {key === 'experience' ? 'Experience' : 'Education'}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Both panels occupy the same cell; the cell keeps the taller height so nothing jumps */}
        <div className="grid min-h-[30rem] md:col-span-7">
          <ol
            id="panel-experience"
            role="tabpanel"
            aria-labelledby="tab-experience"
            aria-hidden={tab !== 'experience'}
            ref={refs.experience}
            className={panelClass('experience')}
          >
            {tab === 'experience' && rail}
            {experience.map((job, i) => {
              const on = tab === 'experience' && i <= active
              return (
                <li key={job.org} className="relative pb-16 pl-[4.25rem] last:pb-0 md:pb-20">
                  <span
                    data-dot
                    aria-hidden
                    className={`absolute left-0 top-0 grid size-11 place-items-center rounded-full border transition-[background-color,border-color,box-shadow,color] duration-500 ${
                      on ? ACTIVE_DOT : IDLE_DOT
                    }`}
                  >
                    <BriefcaseBusiness size={19} strokeWidth={1.75} />
                  </span>
                  <p
                    className={`text-[0.875rem] font-bold tabular-nums transition-colors duration-500 ${
                      on ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    {job.period}
                  </p>
                  <h3 className="mt-1 text-[1.5rem] font-bold leading-tight tracking-[-0.024em] text-navy">{job.role}</h3>
                  <p className="mt-0.5 font-medium text-navy/80">
                    {job.org}
                    <span className="font-normal text-muted"> · {job.place}</span>
                  </p>
                  <p className="mt-3 max-w-[36rem] text-[1rem] leading-relaxed text-slate">{job.body}</p>
                </li>
              )
            })}
          </ol>

          <ol
            id="panel-education"
            role="tabpanel"
            aria-labelledby="tab-education"
            aria-hidden={tab !== 'education'}
            ref={refs.education}
            className={panelClass('education')}
          >
            {tab === 'education' && rail}
            {education.map((item, j) => {
              const on = tab === 'education' && j <= active
              return (
                <li key={item.degree} className="relative pb-16 pl-[4.25rem] last:pb-0 md:pb-20">
                  <span
                    data-dot
                    aria-hidden
                    className={`absolute left-0 top-0 grid size-11 place-items-center rounded-full border transition-[background-color,border-color,box-shadow,color] duration-500 ${
                      on ? ACTIVE_DOT : IDLE_DOT
                    }`}
                  >
                    <GraduationCap size={19} strokeWidth={1.75} />
                  </span>
                  <p
                    className={`text-[0.875rem] font-bold tabular-nums transition-colors duration-500 ${
                      on ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    {item.period}
                    <span className="font-medium text-muted"> · {item.status}</span>
                  </p>
                  <h3 className="mt-1 text-[1.5rem] font-bold leading-tight tracking-[-0.024em] text-navy">
                    {item.degree}
                  </h3>
                  <p className="mt-0.5 font-medium text-navy/80">{item.school}</p>
                  <p className="mt-3 max-w-[36rem] text-[1rem] leading-relaxed text-slate">{item.detail}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
