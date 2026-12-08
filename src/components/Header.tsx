import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import logo from '@/assets/logo-navy.png'
import { useHideOnScroll } from '@/hooks'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
]

type Props = {
  onNavigateHome: (sectionId?: string) => void
}

export default function Header({ onNavigateHome }: Props) {
  const hidden = useHideOnScroll()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    e.preventDefault()
    setOpen(false)
    onNavigateHome(sectionId)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-300 ease-out ${
        hidden && !open ? '-translate-y-full' : 'translate-y-0'
      } ${
        scrolled || open
          ? 'border-b border-black/[0.06] bg-canvas/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav aria-label="Main" className="shell flex h-[4.75rem] items-center justify-between md:h-20">
        {/* AM logo only — no adjacent name */}
        <a
          href="#top"
          onClick={(e) => handleLink(e, 'top')}
          aria-label="Asad Masood, home"
          className="inline-flex items-center py-2 transition-opacity duration-150 hover:opacity-80"
        >
          <img src={logo} alt="" className="h-9 w-auto md:h-10" />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => handleLink(e, l.href.slice(1))}
                className="relative px-4 py-2 text-[0.9375rem] font-medium text-slate transition-colors duration-150 hover:text-navy"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleLink(e, 'contact')}
            className="group hidden h-11 items-center gap-2 rounded-full bg-navy ps-5 pe-4 text-[0.9375rem] font-medium text-white shadow-[0_1px_2px_oklch(0_0_0/0.12),0_6px_16px_-8px_rgb(22_34_56/0.45)] transition-[background-color,transform] duration-150 ease-out hover:bg-ink active:scale-[0.96] sm:inline-flex"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight
              size={16}
              strokeWidth={2}
              aria-hidden
              className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full border border-navy/15 bg-surface text-navy transition-colors duration-150 hover:border-navy/35 md:hidden"
          >
            {open ? <X size={20} strokeWidth={1.8} aria-hidden /> : <Menu size={20} strokeWidth={1.8} aria-hidden />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-canvas px-5 pb-6 pt-3 md:hidden">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => handleLink(e, l.href.slice(1))}
                  className="block rounded-xl px-3 py-3 text-lg font-medium text-navy transition-colors hover:bg-stone"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={(e) => handleLink(e, 'contact')}
            className="btn-primary mt-4 w-full justify-center"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight size={17} strokeWidth={2} aria-hidden />
          </a>
        </div>
      )}
    </header>
  )
}
