import { Plus } from 'lucide-react'
import { EMAIL, faqs } from '@/data'

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-porcelain py-28 md:py-40">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <h2 id="faq-title" className="t-h2">
            Questions, answered
          </h2>
          <p className="mt-6 max-w-[22rem]">
            The things founders and studios usually ask first. Anything else,{' '}
            <a href={`mailto:${EMAIL}`} className="font-medium text-navy underline decoration-brass underline-offset-4">
              send me an email
            </a>
            .
          </p>
        </div>

        <div className="border-t border-navy/12 md:col-span-7 md:col-start-6">
          {faqs.map((f, i) => (
            <details key={f.q} className="group border-b border-navy/12" open={i === 0}>
              <summary className="flex cursor-pointer list-none [&::-webkit-details-marker]:hidden items-center justify-between gap-6 py-6 text-left">
                <span className="text-[1.15rem] font-medium tracking-[-0.015em] text-navy md:text-[1.25rem]">{f.q}</span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-navy/15 text-navy transition-all duration-300 group-open:rotate-45 group-open:border-navy group-open:bg-navy group-open:text-white">
                  <Plus size={18} strokeWidth={1.8} aria-hidden />
                </span>
              </summary>
              <p className="max-w-[40rem] pb-7 pr-16">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
