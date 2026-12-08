import { faqs, EMAIL } from '@/data'
import Reveal from './Reveal'
import SplitText from './SplitText'

/** Always-open answers; the heading stays pinned while the answers scroll past. */
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative z-10 bg-surface py-24 md:py-36">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-0">
        <div className="md:col-span-5 md:pr-10">
          <div className="md:sticky md:top-32">
            <Reveal>
              <p className="t-eyebrow">Good to Know</p>
            </Reveal>
            <SplitText id="faq-title" text="Before We Work Together." className="t-h2 mt-4" />
            <Reveal delay={160}>
              <p className="t-lead mt-5 max-w-[22rem] text-slate">
                The things founders and teams usually ask first. Anything else,{' '}
                <a
                  href={`mailto:${EMAIL}?subject=Question`}
                  className="font-medium text-navy underline decoration-detail/70 underline-offset-4"
                >
                  just ask
                </a>
                .
              </p>
            </Reveal>
          </div>
        </div>

        <dl className="cursor-default md:col-span-7">
          {faqs.map((f, i) => (
            <Reveal key={f.q}>
              <div
                className={`group relative grid grid-cols-[2.75rem_1fr] py-6 md:grid-cols-[3.5rem_1fr] md:py-7 ${
                  i < faqs.length - 1 ? 'border-b border-line' : ''
                } ${i === 0 ? 'pt-0 md:pt-0' : ''}`}
              >
                <span aria-hidden className="pt-1.5 md:pt-2">
                  <span className="block text-[0.875rem] font-bold tabular-nums text-detail transition-colors duration-300 group-hover:text-navy">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-1.5 block h-[2px] w-5 origin-left scale-x-0 rounded-full bg-navy transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-x-100" />
                </span>
                <div>
                  <dt className="text-[1.375rem] font-bold leading-snug tracking-[-0.024em] text-navy transition-colors duration-300 group-hover:text-accent md:text-[1.5rem]">
                    {f.q}
                  </dt>
                  <dd className="t-lead mt-2 max-w-[34rem] text-slate transition-colors duration-300 group-hover:text-ink">{f.a}</dd>
                </div>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
