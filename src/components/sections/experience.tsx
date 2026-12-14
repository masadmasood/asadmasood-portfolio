'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { BriefcaseBusiness, GraduationCap, type LucideIcon } from 'lucide-react'
import { education, experience } from '@/data/career'
import { sectionCopy } from '@/data/sections'
import { useScrollFrame } from '@/hooks/use-scroll-frame'
import { requestScrollFrame } from '@/lib/scroll-ticker'
import { cn } from '@/lib/cn'
import Reveal from '@/components/ui/reveal'
import SplitText from '@/components/ui/split-text'

type Tab = 'experience' | 'education'

const copy = sectionCopy.experience
const TABS: Array<{ id: Tab; label: string; icon: LucideIcon }> = [
  { id: 'experience', label: 'Experience', icon: BriefcaseBusiness },
  { id: 'education', label: 'Education', icon: GraduationCap },
]
const DOT_CENTER = 22
const ACTIVE_DOT = 'border-navy bg-navy text-white shadow-[0_0_0_6px_rgb(22_34_56/0.09),0_10px_22px_-8px_rgb(22_34_56/0.55)]'
const IDLE_DOT = 'border-line bg-surface text-muted shadow-[0_6px_14px_-8px_rgb(22_34_56/0.25)]'
const EASE = 'ease-[cubic-bezier(0.19,1,0.22,1)]'

type TimelineEntry = { key: string; period: string; status?: string; title: string; subtitle: string; place?: string; body: string }

const timelines: Record<Tab, TimelineEntry[]> = {
  experience: experience.map((job) => ({
    key: job.org,
    period: job.period,
    title: job.role,
    subtitle: job.org,
    place: job.place,
    body: job.body,
  })),
  education: education.map((item) => ({
    key: item.degree,
    period: item.period,
    status: item.status,
    title: item.degree,
    subtitle: item.school,
    body: item.detail,
  })),
}

export default function Experience() {
  const [tab, setTab] = useState<Tab>('experience')
  const listRefs = useRef<Record<Tab, HTMLOListElement | null>>({ experience: null, education: null })
  const fillRef = useRef<HTMLSpanElement>(null)
  const [active, setActive] = useState(-1)
  const [railEnd, setRailEnd] = useState(0)

  const checkpoints = useRef<number[]>([])

  useEffect(() => {
    const list = listRefs.current[tab]
    if (!list) return
    const items = Array.from(list.querySelectorAll<HTMLElement>(':scope > li'))
    const measure = () => {
      checkpoints.current = items.map((item) => item.offsetTop)
      setRailEnd((checkpoints.current.at(-1) ?? 0) + DOT_CENTER)
      requestScrollFrame()
    }
    const observer = new ResizeObserver(measure)
    items.forEach((item) => observer.observe(item))
    measure()
    return () => observer.disconnect()
  }, [tab])

  useScrollFrame(() => {
    const list = listRefs.current[tab]
    if (!list) return
    const mark = window.innerHeight * 0.9 - list.getBoundingClientRect().top
    const progress = Math.min(1, Math.max(0, (mark - DOT_CENTER) / Math.max(1, railEnd - DOT_CENTER)))
    if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`
    let reached = -1
    checkpoints.current.forEach((top, index) => {
      if (top < mark) reached = index
    })
    if (active !== reached) setActive(reached)
  }, [tab, railEnd])

  const onTabKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const next: Tab = tab === 'experience' ? 'education' : 'experience'
    setTab(next)
    document.getElementById(`tab-${next}`)?.focus()
  }

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative z-10 bg-canvas py-24 md:py-36">
      <div className="wrapper grid gap-12 md:grid-cols-12 md:gap-0">
        <div className="md:col-span-5 md:pr-10">
          <div className="md:sticky md:top-28">
            <Reveal>
              <p className="eyebrow">{copy.eyebrow}</p>
            </Reveal>
            <SplitText id="experience-title" text={copy.title} className="section-title mt-4" />
            <Reveal delay={160}>
              <div className="mt-5 grid max-w-[24rem]">
                {TABS.map(({ id }) => (
                  <p
                    key={id}
                    aria-hidden={tab !== id}
                    className={cn(
                      'text-lead text-slate [grid-area:1/1] transition-[opacity,transform,translate,scale,rotate] duration-500',
                      EASE,
                      tab === id ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0',
                    )}
                  >
                    {copy.intro[id]}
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
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-1 rounded-full bg-navy shadow-[0_6px_16px_-6px_rgb(22_34_56/0.5)] transition-[left,right] ease-[cubic-bezier(0.65,0,0.35,1)]"
                  style={
                    tab === 'education'
                      ? { left: '50%', right: 4, transitionDuration: '520ms, 380ms', transitionDelay: '110ms, 0ms' }
                      : { left: 4, right: '50%', transitionDuration: '380ms, 520ms', transitionDelay: '0ms, 110ms' }
                  }
                />
                {TABS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    id={`tab-${id}`}
                    type="button"
                    role="tab"
                    aria-selected={tab === id}
                    aria-controls={`panel-${id}`}
                    tabIndex={tab === id ? 0 : -1}
                    onClick={() => setTab(id)}
                    className={cn(
                      'relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300',
                      tab === id ? 'text-white' : 'text-slate hover:text-navy',
                    )}
                  >
                    <Icon size={15} strokeWidth={1.85} aria-hidden />
                    {label}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <div className="grid min-h-[30rem] md:col-span-7">
          {TABS.map(({ id, icon: Icon }) => (
            <ol
              key={id}
              id={`panel-${id}`}
              role="tabpanel"
              aria-labelledby={`tab-${id}`}
              aria-hidden={tab !== id}
              ref={(element) => {
                listRefs.current[id] = element
              }}
              className={cn(
                'relative self-start [grid-area:1/1] transition-[opacity,transform,translate,scale,rotate,visibility] duration-500',
                EASE,
                tab === id ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0',
              )}
            >
              {tab === id && (
                <>
                  <span
                    aria-hidden
                    className="absolute left-[21.5px] w-px bg-line"
                    style={{ top: DOT_CENTER, height: Math.max(railEnd - DOT_CENTER, 0) }}
                  />
                  <span ref={fillRef} aria-hidden className="absolute left-[21.5px] w-px origin-top bg-navy" style={{ top: DOT_CENTER, height: Math.max(railEnd - DOT_CENTER, 0) }} />
                </>
              )}
              {timelines[id].map((entry, index) => {
                const reached = tab === id && index <= active
                return (
                  <li key={entry.key} className="relative pb-16 pl-[4.25rem] last:pb-0 md:pb-20">
                    <span
                      data-checkpoint
                      aria-hidden
                      className={cn(
                        'absolute left-0 top-0 grid size-11 place-items-center rounded-full border transition-[background-color,border-color,box-shadow,color] duration-500',
                        reached ? ACTIVE_DOT : IDLE_DOT,
                      )}
                    >
                      <Icon size={19} strokeWidth={1.75} />
                    </span>
                    <p
                      className={cn(
                        'text-[0.875rem] font-bold tabular-nums transition-colors duration-500',
                        reached ? 'text-accent' : 'text-muted',
                      )}
                    >
                      {entry.period}
                      {entry.status && <span className="font-medium text-muted"> · {entry.status}</span>}
                    </p>
                    <h3 className="mt-1 text-[1.5rem] font-bold leading-tight tracking-[-0.024em] text-navy">{entry.title}</h3>
                    <p className="mt-0.5 font-medium text-navy/80">
                      {entry.subtitle}
                      {entry.place && <span className="font-normal text-muted"> · {entry.place}</span>}
                    </p>
                    <p className="mt-3 max-w-[36rem] text-[1rem] leading-relaxed text-slate">{entry.body}</p>
                  </li>
                )
              })}
            </ol>
          ))}
        </div>
      </div>
    </section>
  )
}
