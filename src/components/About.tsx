import { Accessibility, Layers, Route } from 'lucide-react'
import portrait from '@/assets/portrait.webp'

const principles = [
  { icon: Route, title: 'One owner, Figma to production', body: 'Fewer handoffs, so nothing gets lost between design, code and release.' },
  { icon: Layers, title: 'States before screens', body: 'If a record can be draft, submitted, approved or sent back, the interface reads from that one truth.' },
  { icon: Accessibility, title: 'Accessible by default', body: 'Keyboard paths, contrast and plain language are part of the build, not a later pass.' },
]

const tools = 'React, Next.js, TypeScript, Node.js, Express, FastAPI, MongoDB, MySQL, Tailwind CSS, TanStack, Vercel, Figma'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-haze py-28 md:py-40">
      <div className="shell grid gap-16 md:grid-cols-12 md:gap-8 lg:gap-12">
        {/* editorial portrait */}
        <div className="md:col-span-5">
          <figure className="relative mx-auto max-w-[28rem] md:sticky md:top-28">
            <span aria-hidden className="absolute -left-4 -top-4 h-2/5 w-3/5 rounded-tl-[2.25rem] border-l border-t border-brass/70 md:-left-5 md:-top-5" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-navy">
              <svg viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" aria-hidden>
                <ellipse cx="250" cy="210" rx="230" ry="190" transform="rotate(-20 250 210)" fill="#27375a" />
                <ellipse cx="200" cy="250" rx="168" ry="210" transform="rotate(-20 200 250)" fill="none" stroke="#9db4d6" strokeOpacity="0.35" />
                <circle cx="356" cy="132" r="3.5" fill="#d9b679" />
              </svg>
              <img src={portrait} alt="Portrait of Asad Masood" loading="lazy" className="absolute bottom-0 left-1/2 w-[96%] -translate-x-1/2" />
            </div>
            <figcaption className="mt-5 flex items-baseline justify-between gap-4 t-small">
              <span className="font-semibold text-navy">Asad Masood</span>
              <span className="text-muted">Gujranwala, Pakistan</span>
            </figcaption>
          </figure>
        </div>

        <div className="md:col-span-7">
          <h2 id="about-title" className="t-h2">
            About me
          </h2>
          <p className="mt-8 text-[clamp(1.5rem,2.3vw,2.1rem)] font-medium leading-[1.25] tracking-[-0.028em] text-navy">
            A product-focused engineer who likes the unglamorous parts of software: approval chains, permissions, and
            tables with ten thousand rows.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-10">
            <p>
              Most of my work lives inside tools people use all day to get their jobs done. That taught me to care less
              about how a screen looks in a demo and more about how it behaves on the hundredth use.
            </p>
            <p>
              When I join an existing codebase, I read it before I rewrite it. At NYC OTI that meant learning legacy
              patterns quickly, so my modules shipped from the first sprint.
            </p>
          </div>

          <ul className="mt-14 divide-y divide-navy/10 border-y border-navy/10">
            {principles.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-5 py-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-navy shadow-[0_8px_20px_-12px_rgba(20,29,49,0.35)]">
                  <Icon size={19} strokeWidth={1.6} aria-hidden />
                </span>
                <div>
                  <h3 className="font-semibold tracking-[-0.01em] text-navy">{title}</h3>
                  <p className="t-small mt-1">{body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold text-navy">Tools I reach for</h3>
              <p className="t-small mt-3">{tools}</p>
            </div>
            <div className="border-l-2 border-dashed border-brass/60 pl-5">
              <h3 className="font-semibold text-navy">Outside of code</h3>
              <p className="t-small mt-3 text-muted">
                Placeholder: add two or three real interests, such as what Asad reads, makes or plays when he is not
                building.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
