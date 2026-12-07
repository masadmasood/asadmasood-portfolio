import { ArrowUp, Mail } from 'lucide-react'
import logo from '@/assets/logo-navy.png'
import { EMAIL, GITHUB, LINKEDIN, projects } from '@/data'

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

export default function Footer() {
  return (
    <footer className="border-t border-navy/10 bg-haze pt-20 md:pt-24">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img src={logo} alt="" className="h-11 w-auto" />
              <span aria-hidden className="h-7 w-px bg-navy/15" />
              <span className="text-lg font-semibold tracking-[-0.02em] text-navy">Asad Masood</span>
            </div>
            <p className="mt-7 max-w-[24rem] text-navy/80">
              Software engineer and full-stack developer, designing and building products people actually use.
            </p>
            <div className="mt-7 flex gap-2.5">
              {social.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                >
                  <Icon />
                </a>
              ))}
              <a
                href={`mailto:${EMAIL}`}
                aria-label="Email"
                className="grid size-11 place-items-center rounded-full border border-navy/15 bg-white text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
              >
                <Mail size={18} strokeWidth={1.8} aria-hidden />
              </a>
            </div>
          </div>

          <nav aria-label="Work" className="md:col-span-2 md:col-start-7">
            <h3 className="t-small text-muted">Work</h3>
            <ul className="mt-4 space-y-2.5">
              {projects.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} className="font-medium text-navy hover:text-steel">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Site" className="md:col-span-2">
            <h3 className="t-small text-muted">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {[
                ['#process', 'Process'],
                ['#about', 'About'],
                ['#experience', 'Experience'],
                ['#faq', 'FAQ'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="font-medium text-navy hover:text-steel">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h3 className="t-small text-muted">Contact</h3>
            <a href={`mailto:${EMAIL}`} className="mt-4 block font-medium text-navy hover:text-steel">
              Email Asad
            </a>
            <a
              href="https://asadmasood.com/resume"
              target="_blank"
              rel="noreferrer"
              className="mt-2.5 block font-medium text-navy hover:text-steel"
            >
              Resume
            </a>
            <p className="t-small mt-2.5">Gujranwala, Pakistan</p>
          </div>
        </div>
      </div>

      <div className="shell mt-20 flex flex-col gap-4 border-t border-navy/10 py-8 t-small text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Asad Masood</p>
        <p>Designed and built by Asad</p>
        <a href="#top" className="inline-flex items-center gap-2 font-medium text-navy">
          Back to top
          <span className="grid size-8 place-items-center rounded-full border border-navy/15">
            <ArrowUp size={15} aria-hidden />
          </span>
        </a>
      </div>
    </footer>
  )
}
