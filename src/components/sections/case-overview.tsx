import type { Project } from '@/types/content'
import LineReveal from '@/components/ui/line-reveal'
import Reveal from '@/components/ui/reveal'

/** Editorial opening: the overview as a statement, problem and audience beside it, scope as numbered columns. */
export default function CaseOverview({ project }: { project: Project }) {
  const { caseStudy } = project
  return (
    <section aria-label="Overview" id="overview" data-chapter="Overview" className="cs-chapter bg-canvas section-padding">
      <div className="wrapper grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="cs-eyebrow cs-chapter-eyebrow">Overview</p>
          <LineReveal
            as="p"
            text={caseStudy.overview}
            stagger={70}
            className="mt-6 text-[clamp(1.5rem,2.6vw,2.25rem)] font-medium leading-[1.3] tracking-[-0.02em] text-navy"
          />
        </div>
        <div className="space-y-9 lg:col-span-4 lg:col-start-9 lg:pt-12">
          <Reveal>
            <p className="cs-eyebrow">The Problem</p>
            <p className="t-lead mt-3 text-slate">{caseStudy.problem}</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="cs-eyebrow">Who It Serves</p>
            <p className="t-lead mt-3 text-slate">{caseStudy.audience}</p>
          </Reveal>
        </div>
      </div>

      <div className="wrapper mt-20 md:mt-24">
        <p className="cs-eyebrow">What I Delivered</p>
        <ol className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {caseStudy.scope.map((item, index) => (
            <li key={item}>
              <Reveal delay={index * 90} className="cs-scope-item group">
                <span className="cs-scope-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="mt-4 block h-px w-full bg-line">
                  <span className="cs-scope-bar block h-px w-full origin-left bg-[var(--cs-accent)]" />
                </span>
                <p className="mt-5 text-[1.0625rem] font-medium leading-snug text-navy">{item}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
