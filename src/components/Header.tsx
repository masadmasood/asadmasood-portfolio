import { useState } from 'react'
import { ArrowUpRight, Mail, Menu, X } from 'lucide-react'
import logo from '@/assets/logo-navy.png'
import { EMAIL } from '@/data'
import { useHideOnScroll } from '@/hooks'

const links = [
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#faq', label: 'FAQ' },
]

export default function Header() {
  const hidden = useHideOnScroll()
  const [open, setOpen] = useState(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 pt-3 transition-transform duration-500 ease-[cubic-bezier(.2,.7,.1,1)] md:pt-4 ${
        hidden && !open ? '-translate-y-[140%]' : 'translate-y-0'
      }`}
    >
      <div className="shell">
        <nav
          aria-label="Main"
          className="flex h-16 items-center justify-between rounded-full border border-white/70 bg-white/75 pl-5 pr-2 shadow-[0_10px_40px_-18px_rgba(20,29,49,0.35)] backdrop-blur-xl md:h-[4.25rem] md:pl-6"
        >
          <a href="#top" className="flex items-center gap-3" aria-label="Asad Masood, home">
            <img src={logo} alt="" className="h-8 w-auto" />
            <span aria-hidden className="h-6 w-px bg-navy/15" />
            <span className="font-semibold tracking-[-0.02em] text-navy">Asad Masood</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-full px-4 py-2 text-[0.95rem] font-medium text-slate transition-colors hover:bg-haze hover:text-navy"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${EMAIL}`}
              className="group hidden h-12 items-center gap-2.5 rounded-full bg-navy pl-5 pr-2 text-[0.95rem] font-medium text-white transition-colors hover:bg-ink sm:inline-flex"
            >
              <Mail size={17} strokeWidth={1.8} aria-hidden />
              Email me
              <span className="grid size-8 place-items-center rounded-full bg-white/12 transition-transform group-hover:rotate-45">
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
              </span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-12 place-items-center rounded-full bg-haze text-navy lg:hidden"
            >
              {open ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </nav>

        {open && (
          <div
            id="mobile-menu"
            className="mt-2 rounded-[1.75rem] border border-white/70 bg-white/95 p-3 shadow-[0_20px_50px_-20px_rgba(20,29,49,0.4)] backdrop-blur-xl lg:hidden"
          >
            <ul>
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-4 py-3 text-lg font-medium text-navy hover:bg-haze"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-2 flex h-14 items-center justify-center gap-2 rounded-2xl bg-navy font-medium text-white"
            >
              <Mail size={18} aria-hidden /> Email me
            </a>
          </div>
        )}
      </div>
    </header>
  )
}
