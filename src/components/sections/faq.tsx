import { mailto } from '@/data/site'
import { faqs } from '@/data/faqs'
import { sectionCopy } from '@/data/sections'
import { cn } from '@/lib/cn'
import LineReveal from '@/components/ui/line-reveal'
import SectionHeading from '@/components/ui/section-heading'

const copy = sectionCopy.faq

/** Always-open answers; the heading stays pinned while the answers scroll past. */
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative z-10 bg-surface py-24 md:py-36">
      <div className="wrapper grid gap-12 md:grid-cols-12 md:gap-0">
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
                  href={mailto.question}
                  className="font-medium text-navy underline decoration-detail/70 underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent"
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
            <div key={faq.question}>
              <div
                className={cn(
                  'group relative grid grid-cols-[2.75rem_1fr] py-6 md:grid-cols-[3.5rem_1fr] md:py-7',
                  index < faqs.length - 1 && 'border-b border-line',
                  index === 0 && 'pt-0 md:pt-0',
                )}
              >
                <span aria-hidden className="pt-1.5 md:pt-2">
                  <LineReveal
                    as="span"
                    text={String(index + 1).padStart(2, '0')}
                    className="block text-[0.875rem] font-bold tabular-nums text-detail transition-colors duration-300 group-hover:text-accent"
                  />
                  <span className="mt-1.5 block h-[2px] w-5 origin-left scale-x-0 rounded-full bg-accent transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-x-100" />
                </span>
                <div>
                  <LineReveal
                    as="dt"
                    text={faq.question}
                    className="text-[1.375rem] font-bold leading-snug tracking-[-0.024em] text-navy transition-colors duration-300 group-hover:text-accent md:text-[1.5rem]"
                  />
                  <LineReveal
                    as="dd"
                    text={faq.answer}
                    delay={140}
                    stagger={80}
                    className="t-lead mt-2 max-w-[34rem] text-slate transition-colors duration-300 group-hover:text-ink"
                  />
                </div>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
