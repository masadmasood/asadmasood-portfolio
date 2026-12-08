import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import logoLight from '@/assets/logo-light.png'
import { EMAIL, GITHUB, LINKEDIN, projects } from '@/data'
import { useLocalTime } from '@/hooks'
import Reveal from './Reveal'
import RollLabel from './RollLabel'
import { scrollToTarget } from '@/lib/smoothScroll'

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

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

const linkClass =
  'group inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-white/85 transition-colors duration-300 hover:text-white'

export default function Footer({ onNavigateHome, onOpenCaseStudy }: Props) {
  const [copied, setCopied] = useState(false)
  const clock = useLocalTime('Asia/Karachi', true)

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
    <footer id="contact" className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-[10%] -top-[30%] size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(155_177_209/0.14),transparent)]" />
        <img src={logoLight} alt="" className="absolute -bottom-[6%] -right-[4%] w-[min(38rem,60vw)] opacity-[0.045]" />
      </div>

      <div className="shell relative pt-24 md:pt-32">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          {/* closing statement + contact */}
          <Reveal className="lg:col-span-6">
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

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={`mailto:${EMAIL}?subject=Let%27s%20Connect`} className="btn-light group">
                <RollLabel>Let&apos;s Connect</RollLabel>
                <ArrowUpRight
                  size={17}
                  strokeWidth={2}
                  aria-hidden
                  className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-45"
                />
              </a>

              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${EMAIL}`}
                  className="break-all text-[0.9375rem] font-medium text-white/80 underline decoration-white/25 underline-offset-[6px] transition-[color,text-decoration-color] duration-300 hover:text-white hover:decoration-white"
                >
                  {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                  className="relative grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-white/[0.08] text-white/85 transition-[background-color,transform] duration-300 hover:bg-white/[0.16] active:scale-[0.94]"
                >
                  <Check
                    size={15}
                    strokeWidth={2.2}
                    aria-hidden
                    className={`absolute transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                      copied ? 'scale-100 opacity-100 blur-0' : 'scale-[0.25] opacity-0 blur-[4px]'
                    }`}
                  />
                  <Copy
                    size={15}
                    strokeWidth={1.85}
                    aria-hidden
                    className={`transition-[opacity,filter,scale] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                      copied ? 'scale-[0.25] opacity-0 blur-[4px]' : 'scale-100 opacity-100 blur-0'
                    }`}
                  />
                </button>
                <span
                  aria-live="polite"
                  className={`text-[0.8125rem] font-medium text-emerald-300 transition-[opacity,transform] duration-300 ${
                    copied ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0'
                  }`}
                >
                  {copied ? 'Copied' : ''}
                </span>
              </div>
            </div>
          </Reveal>

          {/* link columns */}
          <Reveal delay={120} className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:pt-3">
            <nav aria-label="Navigate">
              <p className="text-[0.8125rem] font-medium text-white/45">Navigate</p>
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
              <p className="text-[0.8125rem] font-medium text-white/45">Case Studies</p>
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
              <p className="text-[0.8125rem] font-medium text-white/45">Connect</p>
              <ul className="mt-5 space-y-3">
                {[
                  { href: LINKEDIN, label: 'LinkedIn', Icon: LinkedinIcon },
                  { href: GITHUB, label: 'GitHub', Icon: GithubIcon },
                ].map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noreferrer" className={linkClass}>
                      <span className="text-white/60">
                        <Icon />
                      </span>
                      <RollLabel>{label}</RollLabel>
                    </a>
                  </li>
                ))}
                <li>
                  <a href="https://asadmasood.com/resume" target="_blank" rel="noreferrer" className={linkClass}>
                    <RollLabel>Resume</RollLabel>
                    <ArrowUpRight size={14} strokeWidth={2} aria-hidden className="text-white/60" />
                  </a>
                </li>
              </ul>
            </nav>
          </Reveal>
        </div>

        {/* live clock + current status */}
        <Reveal className="mt-20 grid gap-10 sm:grid-cols-2 sm:items-end md:mt-28">
          <div>
            <p className="inline-flex items-center gap-2.5 text-[0.8125rem] font-medium text-white/45">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              Local Time in Gujranwala
            </p>
            <p className="mt-3 text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-none tracking-[-0.04em] tabular-nums">
              {clock}
            </p>
            <p className="mt-3 t-small text-white/55">Punjab, Pakistan · PKT (UTC+5)</p>
          </div>
          <div className="sm:text-right">
            <p className="text-[0.8125rem] font-medium text-white/45">Currently</p>
            <p className="mt-2 text-[1.125rem] font-bold">Full Stack Engineer at Telzyx</p>
            <p className="mt-1 t-small text-white/55">Open to select projects &amp; roles</p>
          </div>
        </Reveal>

        {/* divider + bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 py-8 text-[0.875rem] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Asad Masood. All Rights Reserved.</p>
          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            className="group inline-flex cursor-pointer items-center gap-2 font-medium text-white/75 transition-colors duration-300 hover:text-white"
          >
            <RollLabel>Back to Top</RollLabel>
            <ArrowUp size={15} strokeWidth={2} aria-hidden className="transition-transform duration-500 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
