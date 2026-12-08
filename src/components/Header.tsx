import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, FileUser } from 'lucide-react'
import logo from '@/assets/logo-navy.png'
import { EMAIL, GITHUB, LINKEDIN, RESUME } from '@/data'
import { lockScroll } from '@/lib/smoothScroll'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import LiveClock from './LiveClock'
import ArrowRoll from './ArrowRoll'
import RollLabel from './RollLabel'

const links = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
]

type Props = {
  onNavigateHome: (sectionId?: string) => void
  isCaseStudy: boolean
}

const EASE = 'ease-[cubic-bezier(0.19,1,0.22,1)]'

/**
 * Desktop: logo, links and Let's Connect at the top; on scroll the logo and button glide away
 * and the links float as a detached glass pill.
 * Mobile: a solid bar (logo + Menu) that opens a full-screen menu with staggered links.
 */
export default function Header({ onNavigateHome, isCaseStudy }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string | null>('top')
  const [indicator, setIndicator] = useState({ left: 0, right: 0, dir: 1 })
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})
  // while a nav click is scrolling the page, keep the clicked link active (no flicker through sections)
  const navLock = useRef<{ id: string; until: number } | null>(null)
  const progressRef = useRef<HTMLSpanElement>(null)

  // Scroll state + deterministic scroll-spy: the active section is the last one whose top
  // has crossed 38% of the viewport height.
  useEffect(() => {
    let raf = 0
    // page height is measured only when it changes, not on every scroll frame
    let maxScroll = document.documentElement.scrollHeight - window.innerHeight
    const measure = () => {
      maxScroll = document.documentElement.scrollHeight - window.innerHeight
    }
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    window.addEventListener('resize', measure)
    const update = () => {
      raf = 0
      const y = window.scrollY
      const max = maxScroll
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max).toFixed(4) : 0})`
      // hysteresis: switch on past 120px, back off only under 40px — no flicker near the top
      setScrolled((prev) => (prev ? y > 40 : y > 120))
      if (isCaseStudy) {
        setActiveId(null)
        return
      }
      const lock = navLock.current
      if (lock && performance.now() < lock.until) {
        setActiveId(lock.id)
        return
      }
      navLock.current = null
      const line = window.innerHeight * 0.38
      let current: string | null = 'top'
      for (const id of ['top', 'work', 'process', 'about', 'experience', 'faq']) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      setActiveId(current === 'faq' ? null : current)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    // the user taking over the scroll releases the nav lock
    const release = () => {
      navLock.current = null
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    window.addEventListener('wheel', release, { passive: true })
    window.addEventListener('touchstart', release, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchstart', release)
      ro.disconnect()
      window.removeEventListener('resize', measure)
      cancelAnimationFrame(raf)
    }
  }, [isCaseStudy])

  // freeze the page behind the mobile menu; close it if the viewport grows to desktop
  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => {
      mq.removeEventListener('change', onChange)
      lockScroll(false)
    }
  }, [open])

  useLayoutEffect(() => {
    const measure = () => {
      const el = activeId ? linkRefs.current[activeId] : null
      const list = el?.offsetParent as HTMLElement | null
      if (!el || !list) return
      const left = el.offsetLeft
      const right = list.offsetWidth - (el.offsetLeft + el.offsetWidth)
      setIndicator((prev) => ({ left, right, dir: left >= prev.left ? 1 : -1 }))
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [activeId, scrolled])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e: React.MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    e.preventDefault()
    if (sectionId && !isCaseStudy) {
      navLock.current = { id: sectionId, until: performance.now() + 1300 }
      setActiveId(sectionId)
    }
    if (open) {
      lockScroll(false)
      setOpen(false)
    }
    onNavigateHome(sectionId)
  }

  const sectionLabel = links.find((l) => l.id === activeId && l.id !== 'top')?.label ?? (activeId === null && !isCaseStudy ? 'FAQ' : '')

  // desktop only: logo and CTA glide away once the pill takes over
  const stepAside = scrolled ? 'md:pointer-events-none md:-translate-y-4 md:opacity-0' : 'md:translate-y-0 md:opacity-100'

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* mobile: solid bar, never transparent */}
      <span
        aria-hidden
        className={`absolute inset-0 bg-canvas transition-shadow duration-500 md:hidden ${
          scrolled && !open ? 'shadow-[0_1px_0_rgb(22_34_56/0.06),0_14px_30px_-20px_rgb(22_34_56/0.35)]' : ''
        }`}
      >
        {/* reading progress along the bottom edge */}
        <span
          ref={progressRef}
          className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-navy transition-opacity duration-300 ${
            scrolled && !open ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transform: 'scaleX(0)' }}
        />
      </span>
      <nav aria-label="Main" className="shell relative flex h-[4.5rem] items-center justify-between md:h-20">
        <a
          href="/"
          onClick={(e) => go(e, 'top')}
          aria-label="Asad Masood, home"
          className={`inline-flex items-center py-2 transition-[opacity,transform] duration-700 ${EASE} ${stepAside}`}
        >
          <img src={logo} alt="" className="h-9 w-auto [filter:drop-shadow(0_1px_1px_rgb(22_34_56/0.06))_drop-shadow(0_6px_14px_rgb(22_34_56/0.12))] [transform:translateZ(0)] md:h-10" />
          {/* mobile: current section name rolls in beside the logo */}
          <span
            aria-hidden
            className={`ml-3.5 flex items-center gap-3.5 transition-opacity duration-500 md:hidden ${
              scrolled && !open && sectionLabel ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="h-5 w-px bg-navy/15" />
            <span className="relative block h-[1.3em] overflow-hidden text-[0.9375rem] font-medium leading-[1.3] text-navy">
              <span key={sectionLabel} className="section-roll block">
                {sectionLabel}
              </span>
            </span>
          </span>
        </a>

        {/* links: inline at the top on desktop, a detached floating pill once scrolled */}
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden justify-center pt-4 md:flex">
          <div className="pointer-events-auto relative">
            <span
              aria-hidden
              className={`absolute inset-0 rounded-full bg-white/95 shadow-[0_22px_50px_-22px_rgb(22_34_56/0.45),0_4px_12px_-6px_rgb(22_34_56/0.12),0_0_0_1px_rgb(22_34_56/0.06)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] ${
                scrolled ? 'scale-100 opacity-100' : 'scale-[0.96] opacity-0'
              }`}
            />
            <ul className="relative flex items-center gap-0.5 p-1.5">
              <span
                aria-hidden
                className={`pointer-events-none absolute bottom-1.5 top-1.5 rounded-full bg-navy shadow-[0_6px_14px_-6px_rgb(22_34_56/0.6)] transition-[left,right,opacity] ease-[cubic-bezier(0.65,0,0.35,1)] ${
                  activeId ? 'opacity-100' : 'opacity-0'
                }`}
                // drags like the Experience tab: the leading edge moves first, the trailing edge catches up
                style={{
                  left: indicator.left,
                  right: indicator.right,
                  transitionDuration: indicator.dir > 0 ? '520ms, 380ms, 300ms' : '380ms, 520ms, 300ms',
                  transitionDelay: indicator.dir > 0 ? '110ms, 0ms, 0ms' : '0ms, 110ms, 0ms',
                }}
              />
              {links.map((l) => {
                const active = activeId === l.id
                return (
                  <li key={l.id}>
                    <a
                      ref={(el) => {
                        linkRefs.current[l.id] = el
                      }}
                      href={l.id === 'top' ? '/' : `/#${l.id}`}
                      onClick={(e) => go(e, l.id)}
                      aria-current={active ? 'true' : undefined}
                      className={`group relative flex h-9 items-center rounded-full px-3 pb-px text-[0.875rem] font-medium transition-colors duration-500 lg:px-4 lg:text-[0.9375rem] ${
                        active ? 'text-white' : 'text-slate hover:text-navy'
                      }`}
                    >
                      <RollLabel>{l.label}</RollLabel>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className={`flex items-center gap-3 transition-[opacity,transform] duration-700 ${EASE} ${stepAside}`}>
          <a href={`mailto:${EMAIL}?subject=Let%27s%20Connect`} className="btn-primary group hidden h-11 md:inline-flex">
            <RollLabel>Let&apos;s Connect</RollLabel>
            <ArrowRoll icon={ArrowUpRight} size={16} strokeWidth={2} />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="group inline-flex h-11 items-center gap-3 rounded-full bg-navy pl-4 pr-3.5 text-[0.875rem] font-medium text-white shadow-[0_10px_24px_-12px_rgb(22_34_56/0.6)] transition-transform duration-150 active:scale-[0.96] md:hidden"
          >
            <span className="relative block h-[1.3em] overflow-hidden leading-[1.3]">
              <span className={`block transition-transform duration-500 ${EASE} ${open ? '-translate-y-full' : ''}`}>Menu</span>
              <span className={`absolute inset-x-0 top-full block transition-transform duration-500 ${EASE} ${open ? '-translate-y-full' : ''}`}>
                Close
              </span>
            </span>
            <span aria-hidden className="relative block h-3 w-[18px]">
              <span
                className={`absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500 ${EASE} ${
                  open ? 'top-[5px] rotate-45' : 'top-[2px]'
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] rounded-full bg-current transition-[transform,width] duration-500 ${EASE} ${
                  open ? 'top-[5px] w-full -rotate-45' : 'top-[8px] w-[12px]'
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* mobile: full-screen menu under the bar */}
      <div
        id="mobile-menu"
        data-lenis-prevent
        aria-hidden={!open}
        className={`fixed inset-x-0 bottom-0 top-[4.5rem] flex flex-col overflow-y-auto bg-canvas transition-[opacity,visibility] duration-500 md:hidden ${EASE} ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="shell flex flex-col gap-1 pt-6">
          {links.map((l, i) => {
            const active = activeId === l.id
            return (
              <li
                key={l.id}
                className={`transition-[opacity,transform] duration-700 ${EASE} ${open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
              >
                <a
                  href={l.id === 'top' ? '/' : `/#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  tabIndex={open ? 0 : -1}
                  aria-current={active ? 'true' : undefined}
                  className={`-mx-3 flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors duration-300 active:bg-stone ${
                    active ? 'bg-stone' : ''
                  }`}
                >
                  <span className="w-6 text-[0.75rem] font-bold tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[2rem] font-bold leading-tight tracking-[-0.035em] text-navy">{l.label}</span>
                  {active && <span aria-hidden className="ml-auto size-2 rounded-full bg-detail" />}
                </a>
              </li>
            )
          })}
        </ul>

        <div
          className={`shell mt-auto pb-8 pt-10 transition-[opacity,transform] duration-700 ${EASE} ${
            open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
          style={{ transitionDelay: open ? '360ms' : '0ms' }}
        >
          <p className="t-eyebrow">Get in Touch</p>
          <a
            href={`mailto:${EMAIL}?subject=Let%27s%20Connect`}
            tabIndex={open ? 0 : -1}
            className="btn-primary group mt-5 w-full justify-center"
          >
            <RollLabel>Let&apos;s Connect</RollLabel>
            <ArrowRoll icon={ArrowUpRight} size={17} strokeWidth={2} />
          </a>
          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-2">
              {[
                { href: LINKEDIN, label: 'LinkedIn', icon: <LinkedInIcon size={17} /> },
                { href: GITHUB, label: 'GitHub', icon: <GitHubIcon size={17} /> },
                { href: RESUME, label: 'Resume', icon: <FileUser size={18} strokeWidth={1.75} aria-hidden /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  tabIndex={open ? 0 : -1}
                  className="group relative grid size-11 place-items-center rounded-full bg-stone text-navy transition-[background-color,color,transform] duration-200 ease-out hover:bg-navy hover:text-white focus-visible:bg-navy focus-visible:text-white active:scale-[0.92] active:bg-navy active:text-white"
                >
                  {s.icon}
                  {/* minimal tooltip with the link's name */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-navy px-3 py-1.5 text-[0.75rem] font-medium leading-none text-white opacity-0 shadow-[0_8px_18px_-8px_rgb(22_34_56/0.5)] transition-[opacity,transform] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                  >
                    {s.label}
                    <span className="absolute left-1/2 top-full -translate-x-1/2 border-x-[5px] border-t-[5px] border-x-transparent border-t-navy" />
                  </span>
                </a>
              ))}
            </div>
            <p className="text-right text-[0.8125rem] leading-snug text-muted tabular-nums">
              Gujranwala, Pakistan
              <br />
              <span className="inline-flex items-center gap-1.5 font-medium text-navy">
                <LiveClock /> PKT
              </span>
            </p>
          </div>
        </div>
      </div>
    </header>
  )
}
