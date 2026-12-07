import { Plus } from 'lucide-react'
import { EMAIL, faqs } from '@/data'

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-canvas py-24 md:py-36">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <p className="t-eyebrow">FAQ</p>
          <h2 id="faq-title" className="t-h2 mt-4">
            Questions, answered.
          </h2>
          <p className="t-lead mt-5 max-w-[22rem] text-slate">
            Common details founders and studios ask before we start. Anything else,{' '}
            <a
              href={`mailto:${EMAIL}`}
              className="font-medium text-navy underline decoration-bronze/70 underline-offset-4 transition-colors hover:decoration-navy"
            >
              send me an email
            </a>
            .
          </p>
        </div>

        <div className="border-t border-line md:col-span-7 md:col-start-6">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b border-line" open={i === 0}>
              <summary className="flex cursor-pointer list-none [&::-webkit-details-marker]:hidden items-center justify-between gap-6 py-6 text-left">
                <span className="text-[1.125rem] font-semibold tracking-[-0.015em] text-navy md:text-[1.2rem]">
                  {f.q}
                </span>
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-navy/15 text-navy transition-[transform,background-color,border-color,color] duration-200 ease-out group-open:rotate-45 group-open:border-navy group-open:bg-navy group-open:text-white">
                  <Plus size={17} strokeWidth={1.85} aria-hidden />
                </span>
              </summary>
              <p className="max-w-[40rem] pb-7 pr-12 text-slate">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
