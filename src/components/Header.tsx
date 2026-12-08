import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import logo from '@/assets/logo-navy.png'
import { useHideOnScroll } from '@/hooks'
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

export default function Header({ onNavigateHome, isCaseStudy }: Props) {
  const hidden = useHideOnScroll()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({})

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll-spy: highlight the section currently in the middle of the viewport.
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
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [shownActive])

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
        hidden && !open ? '-translate-y-full' : 'translate-y-0'
      } ${
        scrolled || open
          ? 'bg-white/55 shadow-[0_12px_32px_-26px_rgb(22_34_56/0.45)] backdrop-blur-xl backdrop-saturate-150'
          : 'bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="shell flex h-[4.5rem] items-center justify-between md:h-[4.75rem]">
        <a
          href="/"
          onClick={(e) => go(e, 'top')}
          aria-label="Asad Masood, home"
          className="inline-flex items-center py-2 transition-[opacity,transform] duration-300 hover:scale-[1.04] hover:opacity-85"
        >
          <img src={logo} alt="" className="h-9 w-auto md:h-10" />
        </a>

        <ul className="relative hidden items-center gap-1 md:flex">
          {/* sliding active pill */}
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-y-0 my-auto h-9 rounded-full bg-navy/[0.07] transition-[left,width,opacity] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
              shownActive ? 'opacity-100' : 'opacity-0'
            }`}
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
                    active ? 'text-navy' : 'text-slate hover:text-navy'
                  }`}
                >
                  <RollLabel>{l.label}</RollLabel>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" onClick={(e) => go(e, 'contact')} className="btn-primary group hidden h-11 sm:inline-flex">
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
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/70 text-navy shadow-[0_0_0_1px_rgb(22_34_56/0.1)] transition-colors duration-200 hover:bg-white md:hidden"
          >
            {open ? <X size={20} strokeWidth={1.8} aria-hidden /> : <Menu size={20} strokeWidth={1.8} aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="bg-white/90 px-5 pb-6 pt-2 backdrop-blur-xl md:hidden">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`/#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  className={`block rounded-xl px-3 py-3 text-lg font-medium transition-colors hover:bg-stone ${
                    shownActive === l.id ? 'bg-navy/[0.06] text-navy' : 'text-navy/85'
                  }`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={(e) => go(e, 'contact')} className="btn-primary group mt-4 w-full justify-center">
            <RollLabel>Let&apos;s Connect</RollLabel>
            <ArrowUpRight size={17} strokeWidth={2} aria-hidden />
          </a>
        </div>
      )}
    </header>
  )
}
