import { Plus } from 'lucide-react'
import { faqs } from '@/data'
import Reveal from './Reveal'

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-surface pb-16 pt-24 md:pb-24 md:pt-36">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
        <Reveal className="md:col-span-4">
          <p className="t-eyebrow">FAQ</p>
          <h2 id="faq-title" className="t-h2 mt-4">
            Questions, Answered.
          </h2>
          <p className="t-lead mt-5 max-w-[22rem] text-slate">
            Common details founders and studios ask before we start. Anything else,{' '}
            <a
              href="#contact"
              className="font-medium text-navy underline decoration-bronze/70 underline-offset-4 transition-colors hover:decoration-navy"
            >
              reach out directly
            </a>
            .
          </p>
        </Reveal>

        <Reveal delay={120} className="border-t border-line md:col-span-7 md:col-start-6">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b border-line" open={i === 0}>
              <summary className="group/q flex cursor-pointer list-none [&::-webkit-details-marker]:hidden items-center justify-between gap-6 py-6 text-left">
                <span className="text-[1.125rem] font-semibold tracking-[-0.015em] text-navy transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/q:translate-x-1 md:text-[1.2rem]">
                  {f.q}
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-navy/15 text-navy transition-[transform,background-color,border-color,color] duration-200 ease-out group-open:rotate-45 group-open:border-navy group-open:bg-navy group-open:text-white">
                  <Plus size={17} strokeWidth={1.85} aria-hidden />
                </span>
              </summary>
              <p className="max-w-[40rem] pb-7 pr-12 text-slate">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
