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

  /** Full-bleed edge-to-edge architectural CTA section (not a floating card). */
  return (
    <section id="contact" aria-labelledby="cta-title" className="relative overflow-hidden bg-navy py-24 text-white md:py-32">
      {/* subtle orbital geometry echoing the hero */}
      <svg
        aria-hidden
        viewBox="0 0 1440 460"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <ellipse cx="1160" cy="390" rx="560" ry="220" transform="rotate(-11 1160 390)" fill="none" stroke="#ffffff" strokeOpacity="0.1" />
        <ellipse cx="1190" cy="420" rx="430" ry="155" transform="rotate(-11 1190 420)" fill="none" stroke="#ffffff" strokeOpacity="0.06" />
        <circle cx="628" cy="410" r="3.5" fill="#8e7f6b" />
      </svg>

      <div className="shell relative grid gap-10 md:grid-cols-12 md:items-end md:gap-8">
        <div className="md:col-span-6">
          <p className="t-eyebrow !text-accent-soft">Start a Conversation</p>
          <h2 id="cta-title" className="t-h2 mt-5 text-white">
            Have a product idea or a project in mind?
          </h2>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <p className="t-lead text-white/75">
            Share a brief, a link, or just an idea — I&apos;ll get back to you personally.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a href={`mailto:${EMAIL}`} className="btn-light group">
              <Mail size={17} strokeWidth={1.85} aria-hidden />
              <span>Email Me</span>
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
              <span aria-live="polite">{copied ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
