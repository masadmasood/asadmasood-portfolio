import { faqs } from '@/data/faqs'
import { sectionCopy } from '@/data/sections'
import { cn } from '@/lib/cn'
import ArrowRoll from '@/components/ui/arrow-roll'
import Reveal from '@/components/ui/reveal'
import SectionHeading from '@/components/ui/section-heading'

const copy = sectionCopy.faq

/** Always-open answers; the heading stays pinned while the answers scroll past. */
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="glass-clear relative z-10 bg-surface py-24 md:py-36">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-0">
        <div className="md:col-span-5 md:pr-10">
          <SectionHeading
            className="md:sticky md:top-32"
            eyebrow={copy.eyebrow}
            title={copy.title}
            titleId="faq-title"
            leadClassName="max-w-[22rem]"
            lead={
              <>
                {copy.lead}{' '}
                <a
                  href="#contact"
                  className="font-medium text-navy underline decoration-detail/70 underline-offset-4 transition-colors duration-300 hover:text-detail hover:decoration-detail"
                >
                  {copy.leadLink}
                </a>
                .
              </>
            }
          />
        </div>

        <dl className="md:col-span-7">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question}>
              <div
                className={cn(
                  'group relative grid grid-cols-[2.75rem_1fr] py-6 md:grid-cols-[3.5rem_1fr] md:py-7',
                  index < faqs.length - 1 && 'border-b border-line',
                  index === 0 && 'pt-0 md:pt-0',
                )}
              >
                <span aria-hidden className="pt-1.5 md:pt-2">
                  <span className="block text-[0.875rem] font-bold tabular-nums text-detail">{String(index + 1).padStart(2, '0')}</span>
                  <span className="mt-1.5 block h-[2px] w-5 origin-left scale-x-0 rounded-full bg-detail transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-x-100" />
                </span>
                <div>
                  <dt className="text-[1.375rem] font-bold leading-snug tracking-[-0.024em] text-navy transition-colors duration-300 group-hover:text-detail md:text-[1.5rem]">
                    {faq.question}
                  </dt>
                  <dd className="t-lead mt-2 max-w-[34rem] text-slate transition-colors duration-300 group-hover:text-ink">
                    {faq.answer}
                    {faq.cta && (
                      <a
                        href={faq.cta.href}
                        className="group/cta mt-4 flex w-fit items-center gap-2 rounded-full py-1 text-[1rem] font-bold text-detail transition-colors duration-300 hover:text-navy"
                      >
                        <span className="underline decoration-detail/40 underline-offset-[5px] transition-[text-decoration-color] duration-300 group-hover/cta:decoration-navy">
                          {faq.cta.label}
                        </span>
                        <ArrowRoll direction="right" size={16} strokeWidth={2} />
                      </a>
                    )}
                  </dd>
                </div>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
