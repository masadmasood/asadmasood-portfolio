import { exampleMatches } from '@/data/projects'
import type { CaseStory } from '@/types/content'

export default function CaseReport({ report }: Pick<Extract<CaseStory, { mode: 'journey' }>, 'report'>) {
  return (
    <section id="report" data-chapter="Matches" aria-labelledby="report-title" className="cs-chapter cs-section">
      <div className="wrapper grid items-center gap-9 md:grid-cols-2 md:gap-16 lg:gap-24">
        <div>
          <p className="cs-eyebrow cs-chapter-eyebrow">Reading the report</p>
          <h2 id="report-title" className="section-title mt-5">
            {report.title}
          </h2>
          <p className="cs-copy mt-5">{report.detail}</p>
        </div>
        <figure>
          <figcaption className="meta-label text-muted">Illustrative degree matches</figcaption>
          <ol className="mt-5 space-y-5 text-navy">
            {exampleMatches.map(({ name, score }) => (
              <li key={name}>
                <div className="flex items-baseline justify-between gap-4 font-bold">
                  {name}
                  <span className="text-2xl tracking-tight tabular-nums">{score}%</span>
                </div>
                <div className="mt-1.5 h-2 bg-navy/10">
                  <div className="h-full bg-navy" style={{ width: `${score}%` }} />
                </div>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </section>
  )
}
