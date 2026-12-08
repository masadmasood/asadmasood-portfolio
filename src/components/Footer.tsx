import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, FileText } from 'lucide-react'
import logoLight from '@/assets/logo-light.png'
import { EMAIL, GITHUB, LINKEDIN, RESUME, WHATSAPP, projects } from '@/data'
import { useInViewOnce, useLocalTime } from '@/hooks'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon, type IconProps } from './BrandIcons'
import RollLabel from './RollLabel'
import SplitText from './SplitText'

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

const external = [
  { href: LINKEDIN, label: 'LinkedIn', Icon: LinkedInIcon },
  { href: GITHUB, label: 'GitHub', Icon: GitHubIcon },
  { href: WHATSAPP, label: 'WhatsApp', Icon: WhatsAppIcon },
  {
    href: RESUME,
    label: 'Resume',
    Icon: ({ size, className }: IconProps) => <FileText size={size} strokeWidth={1.85} aria-hidden className={className} />,
  },
]

const labelClass = 'text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-white/40 sm:text-[0.75rem] sm:tracking-[0.14em]'
const listClass = 'mt-5 space-y-3'
const linkClass =
  'group inline-flex items-center gap-1.5 text-[0.875rem] font-medium leading-snug text-white/80 transition-colors duration-300 hover:text-white sm:text-[0.9375rem]'

/**
 * On large screens the footer sits underneath the page and is revealed as the content
 * scrolls away (sticky curtain), with its inner content drifting up for extra parallax.
 */
export default function Footer({ onNavigateHome, onOpenCaseStudy }: Props) {
  const [copied, setCopied] = useState(false)
  const time = useLocalTime('Asia/Karachi', true)
  const footerRef = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const [signRef, signed] = useInViewOnce<HTMLDivElement>(0.6)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const footer = footerRef.current
      const main = document.querySelector('main')
      if (!footer || !main || !innerRef.current) return
      const vh = window.innerHeight
      // how much of the footer is uncovered (0 → 1)
      const reveal = Math.min(1, Math.max(0, (vh - main.getBoundingClientRect().bottom) / footer.offsetHeight))
      innerRef.current.style.transform = `translate3d(0, ${Math.round((1 - reveal) * 70)}px, 0)`
      innerRef.current.style.opacity = (0.35 + reveal * 0.65).toFixed(3)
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
        <div className="absolute -left-[10%] -top-[35%] size-[48rem] rounded-full bg-[radial-gradient(closest-side,rgb(155_177_209/0.14),transparent)]" />
        <div className="absolute -bottom-[40%] right-[10%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(142_127_107/0.12),transparent)]" />
      </div>

      <div ref={innerRef} className="shell relative pt-20 will-change-transform md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <a
              href="/"
              onClick={(e) => go(e, 'top')}
              aria-label="Asad Masood, home"
              className="group inline-block"
            >
              <img
                src={logoLight}
                alt=""
                className="h-11 w-auto transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04] md:h-12"
              />
            </a>

            <p className="mt-16 inline-flex items-center gap-2.5 text-[0.875rem] font-medium text-white/65 md:mt-20">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Open to freelance, contract &amp; full-time roles
            </p>
            <SplitText
              text="Let's Build Something People Actually Use."
              className="mt-5 max-w-[14ch] text-[clamp(2.4rem,5.2vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.045em] text-white"
            />

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a href={`mailto:${EMAIL}?subject=Let%27s%20Connect`} className="btn-light group">
                <RollLabel>Let&apos;s Connect</RollLabel>
                <ArrowUpRight
                  size={17}
                  strokeWidth={2}
                  aria-hidden
                  className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:rotate-45"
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

          {/* three link columns stay together on every screen size */}
          <div className="grid grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-10 lg:col-span-5 lg:self-end lg:pb-2">
            <nav aria-label="Navigate">
              <p className={labelClass}>Navigate</p>
              <ul className={listClass}>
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
              <ul className={listClass}>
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
              <ul className={listClass}>
                {external.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" className={`${linkClass} gap-2 sm:gap-2.5`}>
                      <Icon size={15} className="shrink-0 text-white/55 transition-colors duration-300 group-hover:text-white" />
                      <RollLabel>{label}</RollLabel>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* handwritten signature, written in once it scrolls into view */}
        <div ref={signRef} className="mt-16 flex items-end justify-between gap-6 md:mt-20">
          <p
            aria-label="Asad Masood"
            className={`signature-write -mb-2 pr-6 font-[family-name:var(--font-signature)] text-[clamp(3.5rem,8vw,6.5rem)] leading-[1.25] text-white/90 ${
              signed ? 'is-written' : ''
            }`}
          >
            Asad Masood
          </p>
        </div>

        {/* bottom bar */}
        <div className="mt-6 flex flex-col gap-4 border-t border-white/10 py-7 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-[0.8125rem] text-white/50 md:text-[0.875rem]">© 2026 Asad Masood. All rights reserved.</p>
          <p className="flex flex-col sm:items-end">
            <span className="text-[0.75rem] font-medium uppercase tracking-[0.12em] text-white/40">Gujranwala, Pakistan</span>
            <span className="mt-1 text-[1.375rem] font-bold leading-none tracking-[-0.01em] text-white md:text-[1.625rem]">
              <Clock time={time} />
              <span className="ml-2 text-[0.8125rem] font-medium tracking-normal text-white/50">PKT</span>
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}

/** Live time with fixed-width digits, so ticking seconds never nudge the layout. */
function Clock({ time }: { time: string }) {
  return (
    <span aria-label={time}>
      {time.split('').map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} aria-hidden className="inline-block w-[0.6em] text-center">
            {ch}
          </span>
        ) : (
          <span key={i} aria-hidden className={ch === ':' ? 'inline-block px-[0.04em] opacity-60' : ''}>
            {ch}
          </span>
        ),
      )}
    </span>
  )
}
