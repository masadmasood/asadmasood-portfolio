import CaseMatches from './case-matches'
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
        <CaseMatches matches={exampleMatches} />
      </div>
    </section>
  )
}
