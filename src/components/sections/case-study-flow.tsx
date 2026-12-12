import type { CaseStudy } from '@/types/content'
import Reveal from '@/components/ui/reveal'

/** The project's core journey or lifecycle as numbered, connected steps. */
export default function CaseStudyFlow({ flow }: { flow: CaseStudy['flow'] }) {
  return (
    <section aria-labelledby="flow-title" className="py-12 md:py-16">
      <Reveal>
        <p className="t-eyebrow">How It Flows</p>
        <h2 id="flow-title" className="mt-3 text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold tracking-[-0.03em] text-navy">
          {flow.title}
        </h2>
      </Reveal>
      <ol
        className="relative mt-10 grid gap-4 md:gap-5"
        style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${flow.steps.length > 4 ? 11 : 13}rem), 1fr))` }}
      >
        {flow.steps.map((step, index) => (
          <li key={step.title}>
            <Reveal delay={index * 90} className="h-full">
              <div className="glass-panel group relative flex h-full flex-col rounded-[1.25rem] bg-surface p-6 shadow-[0_0_0_1px_rgb(22_34_56/0.06),0_18px_40px_-28px_rgb(22_34_56/0.35)] transition-[box-shadow,transform,translate,scale,rotate] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1 hover:shadow-[0_0_0_1px_rgb(22_34_56/0.1),0_26px_50px_-28px_rgb(22_34_56/0.45)]">
                <div className="flex items-center gap-3">
                  <span className="glass-gloss grid size-9 place-items-center rounded-full bg-navy text-[0.8125rem] font-bold tabular-nums text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {index < flow.steps.length - 1 && (
                    <span aria-hidden className="relative h-px flex-1 bg-line">
                      <span className="absolute inset-y-0 left-0 w-0 bg-detail transition-[width] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:w-full" />
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-[1.1875rem] font-bold tracking-[-0.02em] text-navy">{step.title}</h3>
                <p className="t-small mt-1.5 text-slate">{step.detail}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
