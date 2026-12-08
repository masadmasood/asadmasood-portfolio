import { faqs, EMAIL } from '@/data'
import Reveal from './Reveal'

/** Always-open answers; the heading stays pinned while the answers scroll past. */
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-surface py-24 md:py-36">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <Reveal>
              <p className="t-eyebrow">FAQ</p>
            </Reveal>
            <Reveal delay={80}>
              <h2 id="faq-title" className="t-h2 mt-4">
                Questions, Answered.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="t-lead mt-5 max-w-[22rem] text-slate">
                What founders and studios usually ask before we start. Anything else,{' '}
                <a
                  href={`mailto:${EMAIL}?subject=Question`}
                  className="font-medium text-navy underline decoration-bronze/70 underline-offset-4"
                >
                  just ask
                </a>
                .
              </p>
            </Reveal>
          </div>
        </div>

        <dl className="md:col-span-7 md:col-start-6">
          {faqs.map((f) => (
            <Reveal key={f.q}>
              <div className="relative border-b border-line py-9 pl-8 md:py-11">
                <span aria-hidden className="absolute left-0 top-[3rem] h-px w-4 bg-bronze md:top-[3.5rem]" />
                <dt className="text-[1.375rem] font-bold leading-snug tracking-[-0.024em] text-navy md:text-[1.5rem]">
                  {f.q}
                </dt>
                <dd className="t-lead mt-3 max-w-[36rem] text-slate">{f.a}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
