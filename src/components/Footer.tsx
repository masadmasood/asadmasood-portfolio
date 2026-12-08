import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import logo from '@/assets/logo-navy.png'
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
  { href: '#education', label: 'Education' },
  { href: '#faq', label: 'FAQ' },
]

export default function Footer() {
  return (
    <footer className="bg-canvas">
      <div className="shell py-16 md:py-20">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          {/* Left: AM logo only (matching navbar) + concise positioning */}
          <div className="max-w-sm">
            <a
              href="#top"
              aria-label="Asad Masood, back to top"
              className="inline-block transition-opacity duration-150 hover:opacity-80"
            >
              <img src={logo} alt="" className="h-11 w-auto" />
            </a>
            <p className="mt-4 t-small text-slate">
              Software &amp; Product Engineer — designing and building digital products people actually use.
            </p>
          </div>

          {/* Right: clean horizontal editorial links + social icons */}
          <div className="flex flex-col gap-6 md:items-end">
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-2.5">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-[0.9375rem] font-medium text-navy transition-colors duration-150 hover:text-accent"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="https://asadmasood.com/resume"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[0.9375rem] font-medium text-navy transition-colors duration-150 hover:text-accent"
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
                  className="grid size-10 place-items-center rounded-full bg-surface text-navy shadow-[0_0_0_1px_oklch(0_0_0/0.08)] transition-[background-color,color,transform] duration-150 ease-out hover:bg-navy hover:text-white active:scale-[0.96]"
                >
                  <Icon />
                </a>
              ))}
              <a
                href={`mailto:${EMAIL}`}
                aria-label="Email"
                className="grid size-10 place-items-center rounded-full bg-surface text-navy shadow-[0_0_0_1px_oklch(0_0_0/0.08)] transition-[background-color,color,transform] duration-150 ease-out hover:bg-navy hover:text-white active:scale-[0.96]"
              >
                <Mail size={17} strokeWidth={1.85} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-4 py-6 t-small text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Asad Masood · Gujranwala, Pakistan</p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-medium text-navy transition-colors duration-150 hover:text-accent"
          >
            <span>Back to top</span>
            <span className="grid size-8 place-items-center rounded-full bg-surface shadow-[0_0_0_1px_oklch(0_0_0/0.08)]">
              <ArrowUp size={15} strokeWidth={1.85} aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  )
}
