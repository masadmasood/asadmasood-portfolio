import type { Project } from '@/types/content'
import LineReveal from '@/components/ui/line-reveal'
import { CornerDownRight } from 'lucide-react'

/** The solution follows the same editorial grid as the challenges. */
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
      <div className="wrapper mt-10 grid gap-5 lg:grid-cols-12 lg:gap-10">
        <h3 className="flex items-center gap-3 self-start text-xl font-bold text-[var(--cs-accent)] lg:col-span-4">
          <CornerDownRight size={23} strokeWidth={1.75} aria-hidden />
          How I Solved It
        </h3>
        <LineReveal text={solution} stagger={45} className="text-lg leading-relaxed text-slate lg:col-span-8 lg:text-xl" />
      </div>
    </section>
  )
}
