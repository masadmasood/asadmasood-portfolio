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

  /** Full-bleed architectural closing statement — echoes the hero thesis and orbital geometry. */
  return (
    <section id="contact" aria-labelledby="cta-title" className="relative overflow-hidden bg-navy py-28 text-white md:py-40">
      {/* Centered architectural orbital rings echoing the hero */}
      <svg
        aria-hidden
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <circle cx="720" cy="300" r="380" fill="none" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="1" />
        <circle cx="720" cy="300" r="540" fill="none" stroke="#ffffff" strokeOpacity="0.045" strokeWidth="1" />
        <circle cx="340" cy="300" r="3.5" fill="#8e7f6b" />
        <circle cx="1100" cy="300" r="3.5" fill="#8e7f6b" />
      </svg>

      <div className="shell relative text-center">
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
            <Mail size={17} strokeWidth={1.85} aria-hidden />
            <span>Start a Conversation</span>
            <ArrowUpRight
              size={17}
              strokeWidth={2}
              aria-hidden
              className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <button type="button" onClick={copy} className="btn-outline-light cursor-pointer">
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
            <span aria-live="polite">{copied ? 'Email Copied' : 'Copy Email'}</span>
          </button>
        </div>

        <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-6 border-t border-white/10 pt-8 text-sm sm:grid-cols-3">
          {[
            ['Availability', 'Remote Worldwide'],
            ['Engagement', 'Contracts & Full-Time'],
            ['Approach', 'End-to-End Ownership'],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-white/45">{label}</dt>
              <dd className="mt-1 font-medium text-white/90">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
