import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import logo from '@/assets/logo-navy.png'
import { EMAIL } from '@/data'
import RollLabel from './RollLabel'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
]

type Props = {
  onNavigateHome: (sectionId?: string) => void
  isCaseStudy: boolean
}

/**
 * Fixed navigation. At the top: logo, links, Let's Connect. Once scrolled, the logo and
 * button step aside and the four links detach into a floating glass pill.
 */
export default function Header({ onNavigateHome, isCaseStudy }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (isCaseStudy) {
      setActiveId(null)
      return
    }
    const ids = [...links.map((l) => l.id), 'faq', 'top']
    const els = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [isCaseStudy])

  const shownActive = links.some((l) => l.id === activeId) ? activeId : null

  useLayoutEffect(() => {
    const measure = () => {
      const el = shownActive ? linkRefs.current[shownActive] : null
      if (el) setIndicator({ left: el.offsetLeft, width: el.offsetWidth })
    }
    measure()
    const t = window.setTimeout(measure, 520) // re-measure after the pill finishes resizing
    window.addEventListener('resize', measure)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('resize', measure)
    }
  }, [shownActive, scrolled])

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

  const ease = 'duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]'
  const stepAside = scrolled ? 'md:pointer-events-none md:-translate-y-3 md:opacity-0' : ''

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* mobile glass backing once scrolled */}
      <div
        aria-hidden
        className={`absolute inset-0 bg-white/70 backdrop-blur-xl transition-opacity md:hidden ${ease} ${
          scrolled || open ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <nav aria-label="Main" className="shell relative flex h-[4.5rem] items-center justify-between md:h-[5rem]">
        <a
          href="/"
          onClick={(e) => go(e, 'top')}
          aria-label="Asad Masood, home"
          className={`inline-flex items-center py-2 transition-[opacity,transform] ${ease} ${stepAside}`}
        >
          <img src={logo} alt="" className="h-9 w-auto md:h-10" />
        </a>

        <div className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <ul
            className={`relative flex items-center gap-0.5 rounded-full transition-[background-color,box-shadow,padding,transform] ${ease} ${
              scrolled
                ? 'translate-y-1.5 bg-white/75 p-1.5 shadow-[0_18px_44px_-20px_rgb(22_34_56/0.4),0_0_0_1px_rgb(22_34_56/0.06)] backdrop-blur-xl backdrop-saturate-150'
                : 'bg-transparent p-1.5'
            }`}
          >
            <span
              aria-hidden
              className={`pointer-events-none absolute top-1.5 bottom-1.5 rounded-full transition-[left,width,opacity,background-color] ${ease} ${
                shownActive ? 'opacity-100' : 'opacity-0'
              } ${scrolled ? 'bg-navy' : 'bg-navy/[0.07]'}`}
              style={{ left: indicator.left, width: indicator.width }}
            />
            {links.map((l) => {
              const active = shownActive === l.id
              return (
                <li key={l.id}>
                  <a
                    ref={(el) => {
                      linkRefs.current[l.id] = el
                    }}
                    href={`/#${l.id}`}
                    onClick={(e) => go(e, l.id)}
                    aria-current={active ? 'true' : undefined}
                    className={`group relative block rounded-full px-4 py-2 text-[0.9375rem] font-medium transition-colors duration-300 ${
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

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${EMAIL}?subject=Let%27s%20Connect`}
            className={`btn-primary group hidden h-11 transition-[opacity,transform] sm:inline-flex ${ease} ${stepAside}`}
          >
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
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/80 text-navy shadow-[0_0_0_1px_rgb(22_34_56/0.1)] md:hidden"
          >
            {open ? <X size={20} strokeWidth={1.8} aria-hidden /> : <Menu size={20} strokeWidth={1.8} aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="relative px-5 pb-6 pt-1 md:hidden">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`/#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  className={`block rounded-xl px-3 py-3 text-lg font-medium ${
                    shownActive === l.id ? 'bg-navy text-white' : 'text-navy'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${EMAIL}?subject=Let%27s%20Connect`} className="btn-primary group mt-4 w-full justify-center">
            <RollLabel>Let&apos;s Connect</RollLabel>
            <ArrowUpRight size={17} strokeWidth={2} aria-hidden />
          </a>
        </div>
      )}
    </header>
  )
}
