import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react'
import logoLight from '@/assets/logo-light.png'
import { EMAIL, GITHUB, LINKEDIN, projects } from '@/data'
import { useLocalTime } from '@/hooks'
import RollLabel from './RollLabel'

type Props = {
  onNavigateHome: (sectionId?: string) => void
  onOpenCaseStudy: (slug: string) => void
}

const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
]

type IconProps = { size?: number; className?: string }

function LinkedInIcon({ size = 16, className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

function GitHubIcon({ size = 16, className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden className={className}>
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3Z" />
    </svg>
  )
}

const external = [
  { href: LINKEDIN, label: 'LinkedIn', Icon: LinkedInIcon },
  { href: GITHUB, label: 'GitHub', Icon: GitHubIcon },
  {
    href: 'https://asadmasood.com/resume',
    label: 'Resume',
    Icon: ({ size, className }: IconProps) => <FileText size={size} strokeWidth={1.85} aria-hidden className={className} />,
  },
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

            <div className="mt-10 flex flex-wrap items-center gap-3">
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
                    <a href={`/#${l.id}`} onClick={(e) => go(e, l.id)} className={linkClass}>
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
                {external.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" className={`${linkClass} gap-2.5`}>
                      <Icon size={16} className="shrink-0 text-white/55 transition-colors duration-300 group-hover:text-white" />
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
        </div>
      </div>
    </footer>
  )
}
