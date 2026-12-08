import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import logoLight from '@/assets/logo-light.png'
import { EMAIL, GITHUB, LINKEDIN } from '@/data'
import { useLocalTime } from '@/hooks'
import Reveal from './Reveal'
import RollLabel from './RollLabel'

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

const social = [
  { href: LINKEDIN, label: 'LinkedIn', Icon: LinkedinIcon },
  { href: GITHUB, label: 'GitHub', Icon: GithubIcon },
]

const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
]

type Props = {
  onNavigateHome: (sectionId?: string) => void
}

/**
 * CTA and footer as one composition: the CTA panel sits centred on the seam,
 * its upper half over the page and its lower half inside the navy footer.
 */
export default function Footer({ onNavigateHome }: Props) {
  const [copied, setCopied] = useState(false)
  const time = useLocalTime()

  const copyContact = async () => {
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
    <>
      {/* CTA panel straddling the page/footer seam */}
      <div id="contact" className="relative z-10 bg-surface pt-8 md:pt-12">
        <div className="shell">
          <Reveal className="-mb-44 md:-mb-64">
            <div className="group/cta relative overflow-hidden rounded-[2rem] bg-[linear-gradient(140deg,#33486f_0%,#283d63_50%,#22375b_100%)] ring-1 ring-inset ring-white/[0.08] px-6 py-16 text-center text-white shadow-[0_40px_80px_-30px_rgb(10_17_31/0.75)] sm:px-10 md:rounded-[2.5rem] md:py-20">
              <svg
                aria-hidden
                viewBox="0 0 1200 520"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-[1600ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/cta:scale-105"
              >
                <circle cx="600" cy="260" r="300" fill="none" stroke="#fff" strokeOpacity="0.08" />
                <circle cx="600" cy="260" r="450" fill="none" stroke="#fff" strokeOpacity="0.05" />
                <circle cx="300" cy="260" r="3.5" fill="#8e7f6b" />
                <circle cx="900" cy="260" r="3.5" fill="#8e7f6b" />
              </svg>

              <div className="relative">
                <p className="inline-flex items-center gap-2.5 text-[0.8125rem] font-bold uppercase tracking-[0.11em] text-accent-soft">
                  <span className="relative flex size-2" aria-hidden>
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>
                  Available for Select Projects &amp; Roles
                </p>
                <h2
                  id="cta-title"
                  className="mx-auto mt-6 max-w-[16ch] text-[clamp(2.2rem,4.4vw,4rem)] font-bold leading-[1.04] tracking-[-0.038em]"
                >
                  Let&apos;s Build Something People Actually Use.
                </h2>
                <p className="t-lead mx-auto mt-5 max-w-[32rem] text-white/72">
                  Have a product, workflow, or engineering challenge in mind? Share a short brief and I&apos;ll reply
                  personally.
                </p>

                <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
                  <a href={`mailto:${EMAIL}?subject=Project%20Inquiry`} className="btn-light group">
                    <RollLabel>Start a Project</RollLabel>
                    <ArrowUpRight
                      size={17}
                      strokeWidth={2}
                      aria-hidden
                      className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                  <button type="button" onClick={copyContact} className="btn-outline-light group">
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
                    <span aria-live="polite">{copied ? 'Contact Copied' : 'Copy Contact'}</span>
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <footer className="bg-navy pt-60 text-white md:pt-[21rem]">
        <div className="shell grid gap-12 pb-14 md:grid-cols-12 md:items-start md:gap-8">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => go(e, 'top')}
              aria-label="Asad Masood, home"
              className="inline-block transition-[opacity,transform] duration-300 hover:scale-[1.04] hover:opacity-85"
            >
              <img src={logoLight} alt="" className="h-10 w-auto" />
            </a>
            <p className="mt-5 max-w-[22rem] t-small text-white/65">
              Software &amp; Product Engineer — crafting clear interfaces and dependable systems.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-[0.8125rem] font-medium text-white/45">Explore</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`/#${l.id}`}
                    onClick={(e) => go(e, l.id)}
                    className="group inline-block text-[0.9375rem] font-medium text-white/80 transition-colors duration-300 hover:text-white"
                  >
                    <RollLabel>{l.label}</RollLabel>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://asadmasood.com/resume"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1 text-[0.9375rem] font-medium text-white/80 transition-colors duration-300 hover:text-white"
                >
                  <RollLabel>Resume</RollLabel>
                  <ArrowUpRight size={14} strokeWidth={2} aria-hidden />
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4 md:justify-self-end">
            <p className="text-[0.8125rem] font-medium text-white/45">Connect</p>
            <div className="mt-4 flex items-center gap-2.5">
              {social.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full bg-white/[0.07] text-white/85 transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1 hover:bg-white hover:text-navy active:scale-[0.96]"
                >
                  <Icon />
                </a>
              ))}
            </div>
            <p className="mt-5 t-small text-white/65 tabular-nums">
              Gujranwala, Punjab, Pakistan
              <br />
              {time} local time · PKT (UTC+5)
            </p>
          </div>
        </div>

        <div className="shell pb-8">
          <p className="t-small text-white/45">© 2026 Asad Masood. Designed and engineered end to end.</p>
        </div>
      </footer>
    </>
  )
}
