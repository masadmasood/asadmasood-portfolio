import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import logo from '@/assets/logo-navy.png'
import { EMAIL } from '@/data'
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
 * Fixed navigation. At the top: logo, links, Let's Connect. On scroll the logo and button
 * glide away and the links float as a detached glass pill (on every screen size).
 * Only opacity/transform animate, on a separate glass layer, so the change stays buttery.
 */
export default function Header({ onNavigateHome, isCaseStudy }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string | null>('top')
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  // Scroll state + deterministic scroll-spy: the active section is the last one whose top
  // has crossed 38% of the viewport height.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      // hysteresis: switch on past 120px, back off only under 40px — no flicker near the top
      setScrolled((prev) => (prev ? y > 40 : y > 120))
      if (isCaseStudy) {
        setActiveId(null)
        return
      }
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
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [isCaseStudy])

  useEffect(() => {
    if (scrolled) setOpen(false)
  }, [scrolled])

  useLayoutEffect(() => {
    const measure = () => {
      const el = activeId ? linkRefs.current[activeId] : null
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth })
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
    setOpen(false)
    onNavigateHome(sectionId)
  }

  const stepAside = scrolled ? 'pointer-events-none -translate-y-4 opacity-0' : 'translate-y-0 opacity-100'

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav aria-label="Main" className="shell relative flex h-[4.5rem] items-center justify-between md:h-20">
        <a
          href="/"
          onClick={(e) => go(e, 'top')}
          aria-label="Asad Masood, home"
          className={`inline-flex items-center py-2 transition-[opacity,transform] duration-700 ${EASE} ${stepAside}`}
        >
          <img src={logo} alt="" className="h-9 w-auto md:h-10" />
        </a>

        {/* links: inline at the top on desktop, a detached floating pill once scrolled */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-3.5 md:pt-4">
          <div
            className={`relative transition-[opacity,transform] duration-700 ${EASE} ${
              scrolled
                ? 'pointer-events-auto translate-y-1 opacity-100'
                : 'max-md:-translate-y-3 max-md:opacity-0 md:pointer-events-auto'
            }`}
          >
            <span
              aria-hidden
              className={`absolute inset-0 rounded-full bg-white/80 shadow-[0_22px_50px_-22px_rgb(22_34_56/0.45),0_4px_12px_-6px_rgb(22_34_56/0.12),0_0_0_1px_rgb(22_34_56/0.06)] backdrop-blur-xl backdrop-saturate-150 transition-[opacity,transform] duration-700 ${EASE} ${
                scrolled ? 'scale-100 opacity-100' : 'scale-[0.94] opacity-0'
              }`}
            />
            <ul className="relative flex items-center gap-0.5 p-1.5">
              <span
                aria-hidden
                className={`pointer-events-none absolute bottom-1.5 top-1.5 rounded-full transition-[left,width,opacity,background-color] duration-700 ${EASE} ${
                  activeId ? 'opacity-100' : 'opacity-0'
                } ${scrolled ? 'bg-navy shadow-[0_6px_14px_-6px_rgb(22_34_56/0.6)]' : 'bg-navy/[0.07]'}`}
                style={{ left: indicator.left, width: indicator.width }}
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
                      className={`group relative flex h-8 items-center rounded-full px-2.5 pb-px text-[0.8125rem] font-medium transition-colors duration-500 sm:px-3.5 md:h-9 md:px-4 md:text-[0.9375rem] ${
                        active ? (scrolled ? 'text-white' : 'text-navy') : 'text-slate hover:text-navy'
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
          <a href={`mailto:${EMAIL}?subject=Let%27s%20Connect`} className="btn-primary group hidden h-11 sm:inline-flex">
            <RollLabel>Let&apos;s Connect</RollLabel>
            <ArrowUpRight
              size={16}
              strokeWidth={2}
              aria-hidden
              className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45"
            />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full bg-white/85 text-navy shadow-[0_8px_20px_-10px_rgb(22_34_56/0.35),0_0_0_1px_rgb(22_34_56/0.08)] md:hidden"
          >
            {open ? <X size={20} strokeWidth={1.8} aria-hidden /> : <Menu size={20} strokeWidth={1.8} aria-hidden />}
          </button>
        </div>
      </nav>

      {/* mobile menu (top of page only — once scrolled the pill takes over) */}
      <div
        id="mobile-menu"
        className={`mx-4 overflow-hidden rounded-3xl bg-white/90 shadow-[0_24px_50px_-24px_rgb(22_34_56/0.4)] backdrop-blur-xl transition-[opacity,transform] duration-500 md:hidden ${EASE} ${
          open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <ul className="p-2">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={l.id === 'top' ? '/' : `/#${l.id}`}
                onClick={(e) => go(e, l.id)}
                className={`block rounded-2xl px-4 py-3 text-lg font-medium ${
                  activeId === l.id ? 'bg-navy text-white' : 'text-navy'
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="p-2 pt-0">
          <a href={`mailto:${EMAIL}?subject=Let%27s%20Connect`} className="btn-primary group w-full justify-center">
            <RollLabel>Let&apos;s Connect</RollLabel>
            <ArrowUpRight size={17} strokeWidth={2} aria-hidden />
          </a>
        </div>
      </div>
    </header>
  )
}
