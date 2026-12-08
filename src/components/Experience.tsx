import { useEffect, useRef, useState } from 'react'
import { GraduationCap } from 'lucide-react'
import { education, experience } from '@/data'

type Tab = 'experience' | 'education'

/**
 * Experience & Education with a smooth sliding tab switcher (Experience active by default)
 * and preserved scroll-activated checkpoints + progressive vertical rail.
 */
export default function Experience() {
  const [tab, setTab] = useState<Tab>('experience')
  const [slideDir, setSlideDir] = useState<'left' | 'right'>('right')
  const listRef = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const list = listRef.current
      if (!list) return
      const mark = window.innerHeight * 0.55
      const rect = list.getBoundingClientRect()
      setProgress(Math.min(1, Math.max(0, (mark - rect.top) / Math.max(rect.height, 1))))
      const dots = list.querySelectorAll<HTMLElement>('[data-dot]')
      let a = -1
      dots.forEach((d, i) => {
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
  }, [tab])

  const switchTab = (next: Tab) => {
    if (next === tab) return
    setSlideDir(next === 'education' ? 'right' : 'left')
    setTab(next)
  }

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      switchTab(tab === 'experience' ? 'education' : 'experience')
    }
  }

  const slideClass = slideDir === 'right' ? 'tab-slide-right' : 'tab-slide-left'

  return (
    <section id="experience" aria-labelledby="exp-title" className="bg-canvas py-24 md:py-36">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <p className="t-eyebrow">Background</p>
            <h2 id="exp-title" className="t-h2 mt-4">
              {tab === 'experience' ? 'Experience' : 'Education'}
            </h2>
            <p className="t-lead mt-5 max-w-[22rem] text-slate">
              {tab === 'experience'
                ? 'From on-site UI engineering to owning production software for teams in New York and Vancouver.'
                : 'Academic foundations in computer science and software engineering.'}
            </p>

            {/* Smooth sliding segmented tab control */}
            <div
              role="tablist"
              aria-label="Career background"
              onKeyDown={onTabKeyDown}
              className="relative mt-8 inline-grid grid-cols-2 rounded-full bg-stone p-1 shadow-[0_0_0_1px_oklch(0_0_0/0.06)]"
            >
              <span
                aria-hidden
                className={`pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-navy shadow-[0_2px_8px_-2px_rgb(22_34_56/0.35)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  tab === 'education' ? 'translate-x-full' : 'translate-x-0'
                }`}
              />
              <button
                id="tab-experience"
                type="button"
                role="tab"
                aria-selected={tab === 'experience'}
                aria-controls="panel-background"
                tabIndex={tab === 'experience' ? 0 : -1}
                onClick={() => switchTab('experience')}
                className={`relative z-10 cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  tab === 'experience' ? 'text-white' : 'text-slate hover:text-navy'
                }`}
              >
                Experience
              </button>
              <button
                id="tab-education"
                type="button"
                role="tab"
                aria-selected={tab === 'education'}
                aria-controls="panel-background"
                tabIndex={tab === 'education' ? 0 : -1}
                onClick={() => switchTab('education')}
                className={`relative z-10 cursor-pointer rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  tab === 'education' ? 'text-white' : 'text-slate hover:text-navy'
                }`}
              >
                Education
              </button>
            </div>
          </div>
        </div>

        <div
          id="panel-background"
          role="tabpanel"
          aria-labelledby={tab === 'experience' ? 'tab-experience' : 'tab-education'}
          className="overflow-hidden md:col-span-7 md:col-start-6"
        >
          <ol key={tab} ref={listRef} className={`relative ${slideClass}`}>
            <span aria-hidden className="absolute bottom-4 left-[7px] top-2 w-px bg-line" />
            <span
              aria-hidden
              className="absolute left-[7px] top-2 w-px origin-top bg-navy transition-[height] duration-150"
              style={{ height: `calc(${progress * 100}% - 1.5rem)` }}
            />

            {tab === 'experience'
              ? experience.map((job, i) => {
                  const on = i <= active
                  return (
                    <li key={job.org} className="relative pb-14 pl-11 last:pb-0">
                      <span
                        data-dot
                        aria-hidden
                        className={`absolute left-0 top-2 size-[15px] rounded-full border-2 transition-[transform,background-color,border-color] duration-300 ease-out ${
                          on ? 'scale-110 border-navy bg-navy' : 'border-line bg-canvas'
                        }`}
                      />
                      <p
                        className={`t-small font-medium tabular-nums transition-colors duration-300 ${
                          on ? 'text-accent' : 'text-muted'
                        }`}
                      >
                        {job.period}
                      </p>
                      <h3 className="mt-1.5 text-[1.4rem] font-bold leading-tight tracking-[-0.024em] text-navy">
                        {job.role}
                      </h3>
                      <p className="mt-1 font-medium text-navy/85">
                        {job.org}
                        <span className="font-normal text-muted"> · {job.place}</span>
                      </p>
                      <p className="mt-3 max-w-[36rem] text-slate">{job.body}</p>
                    </li>
                  )
                })
              : education.map((item, j) => {
                  const on = j <= active
                  return (
                    <li key={item.degree} className="relative pb-14 pl-12 last:pb-0">
                      <span
                        data-dot
                        aria-hidden
                        className={`absolute -left-[9px] top-1 grid size-8 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ease-out ${
                          on ? 'scale-105 border-navy bg-navy text-white' : 'border-line bg-canvas text-muted'
                        }`}
                      >
                        <GraduationCap size={15} strokeWidth={1.85} />
                      </span>
                      <p
                        className={`t-small font-medium tabular-nums transition-colors duration-300 ${
                          on ? 'text-accent' : 'text-muted'
                        }`}
                      >
                        {item.period}
                        <span className="text-muted"> · {item.status}</span>
                      </p>
                      <h3 className="mt-1.5 text-[1.4rem] font-bold leading-tight tracking-[-0.024em] text-navy">
                        {item.degree}
                      </h3>
                      <p className="mt-1 font-medium text-navy/85">{item.school}</p>
                      <p className="mt-3 max-w-[36rem] text-slate">{item.detail}</p>
                    </li>
                  )
                })}
          </ol>
        </div>
      </div>
    </section>
  )
}
