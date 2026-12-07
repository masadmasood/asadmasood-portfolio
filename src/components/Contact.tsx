import { useState } from 'react'
import { EMAIL, GITHUB, LINKEDIN } from '@/data'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" aria-labelledby="cta-title" className="bg-cream px-3 md:px-5">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-navy py-24 text-cream md:rounded-[4rem] md:py-40">
        {/* the logo's dot, enlarged into the composition */}
        <span aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full border border-brass-light/30 md:size-[34rem]" />
        <span aria-hidden className="absolute right-[12%] top-[18%] size-5 rounded-full bg-brass-light md:size-7" />

        <div className="shell relative">
          <h2 id="cta-title" className="t-h2 max-w-[14ch] text-cream">
            Building something people will use every day?
          </h2>
          <p className="t-lead mt-8 max-w-[34rem] text-cream/75">
            Agencies, studios and founders: send a short note about what you're building and where you need help. I work
            across design, frontend, backend and release.
          </p>

          <div className="mt-16 border-t border-cream/15 pt-10">
            <a
              href={`mailto:${EMAIL}`}
              className="block break-all text-[clamp(1.4rem,4.1vw,4.25rem)] font-semibold leading-none tracking-[-0.035em] text-cream transition-colors hover:text-brass-light"
            >
              {EMAIL}
            </a>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex h-14 items-center rounded-full bg-brass-light px-8 font-semibold text-navy transition-colors hover:bg-cream"
              >
                Write an email
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-14 items-center rounded-full border border-cream/30 px-7 font-medium text-cream transition-colors hover:border-cream"
              >
                <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
              </button>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="link-underline text-cream/80">
                LinkedIn
              </a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="link-underline text-cream/80">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
