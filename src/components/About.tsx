import { Compass, Layers, Zap } from 'lucide-react'
import portrait from '@/assets/portrait.webp'

const strengths = [
  { icon: Compass, label: 'Product Thinking' },
  { icon: Layers, label: 'End-to-End Engineering' },
  { icon: Zap, label: 'Ownership & Delivery' },
]

const tools = 'React · Next.js · TypeScript · Node.js · Express · FastAPI · MongoDB · MySQL · Tailwind CSS · Vercel · Figma'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line bg-surface py-24 md:py-36">
      <div className="shell grid items-center gap-14 md:grid-cols-12 md:gap-10 lg:gap-16">
        {/* Editorial portrait inspired by the reference: light elliptical backdrop + top-left corner frame line */}
        <div className="md:col-span-5">
          <figure className="relative mx-auto max-w-[26rem]">
            <span
              aria-hidden
              className="pointer-events-none absolute -left-3.5 -top-3.5 h-2/5 w-2/5 rounded-tl-[2rem] border-l border-t border-bronze/60"
            />
            <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] bg-stone outline outline-1 -outline-offset-1 outline-black/10">
              <svg viewBox="0 0 500 400" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
                <ellipse cx="270" cy="210" rx="220" ry="165" transform="rotate(-16 270 210)" fill="#e8e4dc" />
                <ellipse cx="365" cy="255" rx="150" ry="96" transform="rotate(-18 365 255)" fill="#dfd9cd" fillOpacity="0.85" />
                <path d="M 48 162 C 110 86, 224 58, 336 74" fill="none" stroke="#8e7f6b" strokeOpacity="0.55" strokeWidth="1.2" />
                <circle cx="48" cy="162" r="3.5" fill="#8e7f6b" />
              </svg>
              <img
                src={portrait}
                alt="Portrait of Asad Masood"
                loading="lazy"
                className="relative z-10 mx-auto h-full w-[76%] object-contain object-bottom"
              />
            </div>
          </figure>
        </div>

        {/* Clean single-voice editorial copy */}
        <div className="md:col-span-7">
          <p className="t-eyebrow">About Me</p>
          <h2 id="about-title" className="t-h2 mt-4">
            A product-focused engineer who enjoys design and engineering.
          </h2>
          <p className="t-lead mt-6 max-w-[38rem] text-slate">
            I&apos;m Asad Masood, a software and product engineer who turns complex workflows into clear interfaces and
            dependable systems. Whether launching an AI guidance platform solo, engineering multi-role ERP approval
            queues, or modernizing a live New York City workforce system in React, I care most about how software holds
            up on its hundredth use.
          </p>

          <ul className="mt-9 flex flex-wrap gap-3">
            {strengths.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2.5 rounded-full bg-canvas px-4 py-2.5 text-[0.9375rem] font-medium text-navy shadow-[0_0_0_1px_oklch(0_0_0/0.07),0_1px_2px_oklch(0_0_0/0.04)]"
              >
                <Icon size={17} strokeWidth={1.8} aria-hidden className="text-accent" />
                <span>{label}</span>
              </li>
            ))}
          </ul>

          <p className="t-small mt-8 border-t border-line pt-6 text-muted">{tools}</p>
        </div>
      </div>
    </section>
  )
}
