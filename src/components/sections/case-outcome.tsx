import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/types/content'
import { routes } from '@/lib/routes'
import ArrowRoll from '@/components/ui/arrow-roll'
import LineReveal from '@/components/ui/line-reveal'
import Reveal from '@/components/ui/reveal'

/** Outcome band in the product's deep colour, reflections beside it, then a full-image teaser of the next case study. */
export default function CaseOutcome({ project, next }: { project: Project; next: Project }) {
  const { outcome, limitations, learnings } = project.caseStudy
  return (
    <>
      <section aria-labelledby="outcome-title" id="outcome" data-chapter="Outcome" className="cs-chapter relative overflow-hidden bg-[var(--cs-deep)] py-24 text-white md:py-32">
        <div className="wrapper">
          <p id="outcome-title" className="cs-eyebrow cs-chapter-eyebrow text-white/55">
            Outcome
          </p>
          <LineReveal
            text={outcome}
            stagger={70}
            className="mt-6 max-w-[62rem] text-[clamp(1.625rem,3vw,2.5rem)] font-medium leading-[1.25] tracking-[-0.025em]"
          />
          <div className="mt-16 grid gap-12 border-t border-white/15 pt-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <p className="text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-white/55">What I Learned</p>
              <ul className="mt-5 space-y-4">
                {learnings.map((item) => (
                  <li key={item} className="flex gap-3 text-[1.0625rem] leading-relaxed text-white/85">
                    <span aria-hidden className="mt-[0.7rem] h-px w-4 shrink-0 bg-white/50" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-white/55">What I Would Improve</p>
              <p className="mt-5 text-[1.0625rem] leading-relaxed text-white/85">{limitations}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <nav aria-label="Next case study" className="bg-canvas py-16 md:py-20">
        <div className="wrapper">
          <Link href={routes.project(next.slug)} className="group relative block overflow-hidden rounded-[2rem] text-white">
            <Image
              src={next.identity.heroImage.src}
              alt=""
              width={next.identity.heroImage.width}
              height={next.identity.heroImage.height}
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="h-[clamp(16rem,32vw,24rem)] w-full object-cover transition-[scale] duration-[1200ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04]"
            />
            <span
              aria-hidden
              className="absolute inset-0"
              style={{
                background: `linear-gradient(90deg, ${next.identity.palette.deep}f2 0%, ${next.identity.palette.deep}99 45%, transparent 100%)`,
              }}
            />
            <span className="absolute inset-0 flex flex-col justify-end p-7 md:p-12">
              <span className="text-[0.8125rem] font-bold uppercase tracking-[0.16em] text-white/65">Next Case Study</span>
              <span className="mt-3 flex items-center gap-4 text-[clamp(2.25rem,5vw,4rem)] font-bold leading-none tracking-[-0.04em]">
                {next.name}
                <ArrowRoll direction="right" size={34} strokeWidth={2} />
              </span>
              <span className="mt-3 text-lg text-white/75">{next.fullName}</span>
            </span>
          </Link>
        </div>
      </nav>
    </>
  )
}
