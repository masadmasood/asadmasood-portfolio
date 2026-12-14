import type { CaseStory } from '@/types/content'
import Reveal from '@/components/ui/reveal'
import { FileSearch, Cable, CodeXml, ClipboardCheck, GitMerge, Plus } from 'lucide-react'

const icons = [FileSearch, Cable, CodeXml, ClipboardCheck, GitMerge]

export default function CaseDelivery({ story }: { story: Extract<CaseStory, { mode: 'migration' }> }) {
  return (
    <>
      <section id="parity" data-chapter="Parity tests" aria-labelledby="parity-title" className="cs-chapter cs-section bg-surface">
        <div className="wrapper grid items-start gap-9 md:grid-cols-[2fr_3fr] md:gap-16 lg:gap-24">
          <div>
            <p className="cs-eyebrow cs-chapter-eyebrow">Checks before release</p>
            <h2 id="parity-title" className="section-title mt-5">
              What had to stay the same?
            </h2>
            <p className="cs-copy mt-5">
              I checked the same actions in Java and React. Open a check to see a sample test and its expected result.
            </p>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {story.checks.map((check) => (
              <li key={check.title}>
                <details className="group">
                  <summary className="flex list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="card-title block">{check.title}</span>
                      <span className="mt-2 block leading-relaxed">{check.detail}</span>
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--cs-tint)] text-[var(--cs-accent)] transition-colors group-hover:bg-navy group-hover:text-white">
                      <Plus size={20} aria-hidden className="transition-transform group-open:rotate-45" />
                    </span>
                  </summary>
                  <p className="mb-6 border-l-2 border-[var(--cs-soft)] bg-[var(--cs-tint)] p-5 text-base leading-relaxed text-navy">
                    {check.example}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section
        id="delivery"
        data-chapter="Release plan"
        aria-labelledby="delivery-title"
        className="cs-chapter cs-section bg-[var(--cs-tint)]"
      >
        <div className="wrapper grid items-start gap-10 md:grid-cols-[2fr_3fr] md:gap-16 lg:gap-24">
          <div className="md:sticky md:top-28">
            <p className="cs-eyebrow cs-chapter-eyebrow">Migration process</p>
            <h2 id="delivery-title" className="section-title mt-5">
              {story.boardTitle}
            </h2>
            <p className="cs-copy mt-5">{story.boardNote}</p>
          </div>
          <ol>
            {story.steps.map((step, i) => {
              const Icon = icons[i]!
              return (
                <li
                  className="relative pb-9 pl-16 last:pb-0 not-last:before:absolute not-last:before:inset-y-0 not-last:before:left-5 not-last:before:w-px not-last:before:bg-accent/25"
                  key={step.title}
                >
                  <span className="absolute top-0 left-0 grid size-10 place-items-center rounded-full bg-[var(--cs-accent)] text-white ring-4 ring-[var(--cs-tint)]">
                    <Icon size={19} aria-hidden />
                  </span>
                  <Reveal>
                    <h3 className="pt-1 text-xl leading-snug font-bold tracking-tight text-navy sm:text-2xl">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate">{step.detail}</p>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </section>
    </>
  )
}
