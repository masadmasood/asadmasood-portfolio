import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react'
import logoLight from '@/assets/logo-light.png'
import { EMAIL, GITHUB, LINKEDIN } from '@/data'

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
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
]

type Props = {
  onNavigateHome: (sectionId?: string) => void
}

/** Unified CTA + Footer closing canvas — one cohesive dark midnight-navy experience. */
export default function Footer({ onNavigateHome }: Props) {
  const [copied, setCopied] = useState(false)

  const copyContact = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    e.preventDefault()
    onNavigateHome(sectionId)
  }

  return (
    <footer id="contact" aria-labelledby="cta-title" className="relative overflow-hidden bg-navy text-white">
      {/* Subtle architectural orbital rings echoing the Hero */}
      <svg
        aria-hidden
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle cx="720" cy="270" r="360" fill="none" stroke="#ffffff" strokeOpacity="0.065" strokeWidth="1" />
        <circle cx="720" cy="270" r="530" fill="none" stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1" />
        <circle cx="360" cy="270" r="3.5" fill="#8e7f6b" />
        <circle cx="1080" cy="270" r="3.5" fill="#8e7f6b" />
      </svg>

      {/* Upper tier: Editorial CTA */}
      <div className="shell relative pb-20 pt-28 text-center md:pb-24 md:pt-36">
        <p className="inline-flex items-center gap-2.5 text-[0.8125rem] font-bold uppercase tracking-[0.11em] text-accent-soft">
          <span aria-hidden className="size-2 rounded-full bg-emerald-400" />
          <span>Available for Select Projects &amp; Roles</span>
        </p>

        <h2
          id="cta-title"
          className="mx-auto mt-6 max-w-[16ch] text-[clamp(2.35rem,4.6vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.038em] text-white"
        >
          Let&apos;s build something people actually use.
        </h2>

        <p className="t-lead mx-auto mt-6 max-w-[34rem] text-white/72">
          Have a product, workflow, or engineering challenge in mind? Share a short brief and I&apos;ll reply
          personally.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <a href={`mailto:${EMAIL}`} className="btn-light group">
            <span>Start a Project</span>
            <ArrowUpRight
              size={17}
              strokeWidth={2}
              aria-hidden
              className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <button type="button" onClick={copyContact} className="btn-outline-light cursor-pointer">
            <span className="relative inline-flex size-[17px] items-center justify-center" aria-hidden>
              <Check
                size={17}
                strokeWidth={2}
                className={`absolute transition-[opacity,filter,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                  copied ? 'scale-100 opacity-100 blur-0' : 'scale-[0.25] opacity-0 blur-[4px]'
                }`}
              />
              <Copy
                size={16}
                strokeWidth={1.85}
                className={`transition-[opacity,filter,transform] duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${
                  copied ? 'scale-[0.25] opacity-0 blur-[4px]' : 'scale-100 opacity-100 blur-0'
                }`}
              />
            </span>
            <span aria-live="polite">{copied ? 'Contact Copied' : 'Copy Contact'}</span>
          </button>
        </div>
      </div>

      {/* Lower tier: Integrated Footer (AM logo only, clean links, social icons) */}
      <div className="relative border-t border-white/10">
        <div className="shell flex flex-col justify-between gap-10 py-14 md:flex-row md:items-center">
          <div className="max-w-sm">
            <a
              href="#top"
              onClick={(e) => handleLink(e, 'top')}
              aria-label="Asad Masood, back to top"
              className="inline-block transition-opacity duration-150 hover:opacity-80"
            >
              <img src={logoLight} alt="" className="h-10 w-auto" />
            </a>
            <p className="mt-4 t-small text-white/65">
              Software &amp; Product Engineer — crafting clear interfaces and dependable systems.
            </p>
          </div>

          <div className="flex flex-col gap-6 md:items-end">
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-2.5">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={(e) => handleLink(e, l.href.slice(1))}
                  className="text-[0.9375rem] font-medium text-white/80 transition-colors duration-150 hover:text-white"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="https://asadmasood.com/resume"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[0.9375rem] font-medium text-white/80 transition-colors duration-150 hover:text-white"
              >
                <span>Resume</span>
                <ArrowUpRight size={14} strokeWidth={2} aria-hidden />
              </a>
            </nav>

            <div className="flex items-center gap-2.5">
              {social.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.05] text-white/85 transition-[background-color,color,border-color,transform] duration-150 ease-out hover:border-white hover:bg-white hover:text-navy active:scale-[0.96]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="shell flex flex-col gap-4 py-6 t-small text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Asad Masood · Gujranwala, Pakistan</p>
          <a
            href="#top"
            onClick={(e) => handleLink(e, 'top')}
            className="inline-flex items-center gap-2 font-medium text-white/80 transition-colors duration-150 hover:text-white"
          >
            <span>Back to top</span>
            <span className="grid size-8 place-items-center rounded-full border border-white/15 bg-white/[0.05]">
              <ArrowUp size={15} strokeWidth={1.85} aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
