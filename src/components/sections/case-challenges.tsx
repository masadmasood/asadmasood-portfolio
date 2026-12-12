import type { Project } from '@/types/content'
import LineReveal from '@/components/ui/line-reveal'
import Reveal from '@/components/ui/reveal'

/** The hard parts as numbered statements, then the solution as one confident panel in the product's colour. */
export default function CaseChallenges({ project }: { project: Project }) {
  const { challenges, solution } = project.caseStudy
  return (
    <section aria-labelledby="challenges-title" id="challenges" data-chapter="Challenges" className="cs-chapter bg-canvas section-padding">
      <div className="wrapper grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="cs-eyebrow cs-chapter-eyebrow">Challenges</p>
            <h2
              id="challenges-title"
              className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.035em] text-navy"
            >
              The Hard Parts
            </h2>
          </div>
        </div>
        <ol className="lg:col-span-8">
          {challenges.map((challenge, index) => (
            <li key={challenge} className="group grid grid-cols-[3.5rem_1fr] border-b border-line py-8 first:pt-0 md:grid-cols-[5rem_1fr]">
              <span className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-none tracking-[-0.04em] text-[var(--cs-accent)]/25 transition-colors duration-500 group-hover:text-[var(--cs-accent)]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <LineReveal
                text={challenge}
                stagger={70}
                className="text-[clamp(1.25rem,2vw,1.625rem)] font-medium leading-snug tracking-[-0.02em] text-navy"
              />
            </li>
          ))}
        </ol>
      </div>
      <div className="wrapper mt-16">
        <Reveal variant="soft">
          <div className="relative overflow-hidden rounded-[2rem] bg-[var(--cs-accent)] px-7 py-12 text-white md:px-14 md:py-16">
            <div aria-hidden className="cs-grid-bg absolute inset-0 opacity-[0.08]" />
            <p className="relative text-[0.8125rem] font-bold uppercase tracking-[0.16em] text-white/60">How I Solved It</p>
            <LineReveal
              text={solution}
              stagger={60}
              className="relative mt-5 max-w-[56rem] text-[clamp(1.375rem,2.4vw,2rem)] font-medium leading-[1.35] tracking-[-0.02em]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
