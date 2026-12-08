import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import logoLight from '@/assets/logo-light.png'
import { EMAIL, GITHUB, LINKEDIN, projects } from '@/data'
import { useLocalTime } from '@/hooks'
import { scrollToTarget } from '@/lib/smoothScroll'
import RollLabel from './RollLabel'

type Props = {
  onNavigateHome: (sectionId?: string) => void
  onOpenCaseStudy: (slug: string) => void
}

const navLinks = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
]

const external = [
  { href: LINKEDIN, label: 'LinkedIn' },
  { href: GITHUB, label: 'GitHub' },
  { href: 'https://asadmasood.com/resume', label: 'Resume' },
]

const labelClass = 'text-[0.75rem] font-bold uppercase tracking-[0.14em] text-white/40'
const linkClass =
  'group inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-white/80 transition-colors duration-300 hover:text-white'

/**
 * On large screens the footer sits underneath the page and is revealed as the content
 * scrolls away (sticky curtain), with its inner content drifting up for extra parallax.
 */
export default function Footer({ onNavigateHome, onOpenCaseStudy }: Props) {
  const [copied, setCopied] = useState(false)
  const time = useLocalTime('Asia/Karachi', true)
  const footerRef = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const markRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const footer = footerRef.current
      const main = document.querySelector('main')
      if (!footer || !main || !innerRef.current || !markRef.current) return
      const vh = window.innerHeight
      // how much of the footer is uncovered (0 → 1)
      const reveal = Math.min(1, Math.max(0, (vh - main.getBoundingClientRect().bottom) / footer.offsetHeight))
      innerRef.current.style.transform = `translate3d(0, ${((1 - reveal) * 70).toFixed(1)}px, 0)`
      innerRef.current.style.opacity = (0.35 + reveal * 0.65).toFixed(3)
      markRef.current.style.transform = `translate3d(0, ${((1 - reveal) * 140).toFixed(1)}px, 0) rotate(${((1 - reveal) * -6).toFixed(2)}deg)`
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
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const go = (e: React.MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    e.preventDefault()
    onNavigateHome(sectionId)
  }

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative z-0 overflow-hidden bg-navy text-white [@media(min-width:1024px)_and_(min-height:720px)]:sticky [@media(min-width:1024px)_and_(min-height:720px)]:bottom-0"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-[10%] -top-[35%] size-[48rem] rounded-full bg-[radial-gradient(closest-side,rgb(155_177_209/0.16),transparent)]" />
        <div className="absolute -bottom-[40%] right-[10%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(142_127_107/0.12),transparent)]" />
        <img
          ref={markRef}
          src={logoLight}
          alt=""
          className="absolute -bottom-[6%] -right-[4%] w-[min(38rem,62vw)] opacity-[0.05] will-change-transform"
        />
      </div>

      <div ref={innerRef} className="shell relative pt-24 will-change-transform md:pt-28">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <a
              href="/"
              onClick={(e) => go(e, 'top')}
              aria-label="Asad Masood, home"
              className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:scale-[1.04]"
            >
              <img src={logoLight} alt="" className="h-12 w-auto" />
            </a>
            <p className="mt-8 max-w-[18ch] text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold leading-[1.08] tracking-[-0.035em]">
              Designing and Building Products People Actually Use.
            </p>
            <p className="mt-5 max-w-[30rem] t-small text-white/60">
              Software &amp; Product Engineer based in Gujranwala, Pakistan, building with teams across the US, Canada, and
              beyond.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={`mailto:${EMAIL}?subject=Let%27s%20Connect`} className="btn-light group">
                <RollLabel>Let&apos;s Connect</RollLabel>
                <ArrowUpRight
                  size={17}
                  strokeWidth={2}
                  aria-hidden
                  className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45"
                />
              </a>
              <button type="button" onClick={copyEmail} className="btn-outline-light group">
                <span className="relative inline-flex size-[17px] items-center justify-center" aria-hidden>
                  <Check
                    size={17}
                    strokeWidth={2}
                    className={`absolute transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                      copied ? 'scale-100 opacity-100 blur-0' : 'scale-[0.25] opacity-0 blur-[4px]'
                    }`}
                  />
                  <Copy
                    size={16}
                    strokeWidth={1.85}
                    className={`transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                      copied ? 'scale-[0.25] opacity-0 blur-[4px]' : 'scale-100 opacity-100 blur-0'
                    }`}
                  />
                </span>
                <span aria-live="polite">{copied ? 'Email Copied' : 'Copy Email'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:pt-3">
            <nav aria-label="Navigate">
              <p className={labelClass}>Navigate</p>
              <ul className="mt-5 space-y-3">
                {navLinks.map((l) => (
                  <li key={l.id}>
                    <a href={l.id === 'top' ? '/' : `/#${l.id}`} onClick={(e) => go(e, l.id)} className={linkClass}>
                      <RollLabel>{l.label}</RollLabel>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Case studies">
              <p className={labelClass}>Case Studies</p>
              <ul className="mt-5 space-y-3">
                {projects.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`/work/${p.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        onOpenCaseStudy(p.id)
                      }}
                      className={linkClass}
                    >
                      <RollLabel>{p.name}</RollLabel>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Connect">
              <p className={labelClass}>Connect</p>
              <ul className="mt-5 space-y-3">
                {external.map(({ href, label }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
                      <RollLabel>{label}</RollLabel>
                      <ArrowUpRight
                        size={15}
                        strokeWidth={2}
                        aria-hidden
                        className="text-white/50 transition-[transform,color] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* divider + bottom bar */}
        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 py-7 text-[0.875rem] text-white/50 md:mt-24 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Asad Masood. All rights reserved.</p>
          <p className="inline-flex items-center gap-2.5 tabular-nums">
            <span className="relative flex size-2" aria-hidden>
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            Gujranwala, Pakistan · {time} PKT
          </p>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="group inline-flex cursor-pointer items-center gap-2 self-start font-medium text-white/75 transition-colors duration-300 hover:text-white md:self-auto"
          >
            <RollLabel>Back to Top</RollLabel>
            <ArrowUp size={15} strokeWidth={2} aria-hidden className="transition-transform duration-500 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
