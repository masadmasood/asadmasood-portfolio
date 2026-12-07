import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { EMAIL } from '@/data'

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
    <section id="contact" aria-labelledby="cta-title" className="bg-porcelain px-3 pb-24 md:px-5 md:pb-32">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-ink text-white md:rounded-[2.75rem]">
        {/* orbital lines echoing the hero */}
        <svg aria-hidden viewBox="0 0 1400 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <ellipse cx="1120" cy="430" rx="520" ry="210" transform="rotate(-10 1120 430)" fill="none" stroke="#9db4d6" strokeOpacity="0.2" />
          <ellipse cx="1150" cy="460" rx="420" ry="150" transform="rotate(-10 1150 460)" fill="none" stroke="#9db4d6" strokeOpacity="0.12" />
          <ellipse cx="1180" cy="470" rx="300" ry="96" transform="rotate(-10 1180 470)" fill="#1e2b47" fillOpacity="0.8" />
          <circle cx="604" cy="472" r="4" fill="#d9b679" />
        </svg>

        <div className="relative grid gap-12 px-7 py-16 md:grid-cols-12 md:items-end md:gap-8 md:px-16 md:py-24">
          <div className="md:col-span-6">
            <h2 id="cta-title" className="t-h2 text-white">
              Have a product idea or a project in mind?
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="t-lead text-white/70">
              Share a brief, a link or just an idea. I work across interface, frontend, backend and release, so you have
              one person accountable for the whole build.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-white pl-6 pr-2 font-semibold text-navy transition-colors hover:bg-mist"
              >
                <Mail size={18} strokeWidth={1.8} aria-hidden />
                Email me
                <span className="grid size-10 place-items-center rounded-full bg-navy text-white transition-transform group-hover:rotate-45">
                  <ArrowUpRight size={17} strokeWidth={2} aria-hidden />
                </span>
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex h-14 items-center gap-2.5 rounded-full border border-white/20 px-6 font-medium text-white/85 transition-colors hover:border-white/60 hover:text-white"
              >
                {copied ? <Check size={17} aria-hidden /> : <Copy size={17} aria-hidden />}
                <span aria-live="polite">{copied ? 'Address copied' : 'Copy address'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
