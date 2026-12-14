import type { CSSProperties } from 'react'
import type { Project } from '@/types/content'
import { getNextProject } from '@/data/projects'
import CaseArchitecture from './case-architecture'
import CaseChapters from './case-chapters'
import CaseDelivery from './case-delivery'
import CaseHero from './case-hero'
import CaseJourney from './case-journey'
import CaseLifecycle from './case-lifecycle'
import CaseMigration from './case-migration'
import CaseOutcome from './case-outcome'
import CaseOverview from './case-overview'
import CaseReport from './case-report'
import CasePerformance from './case-performance'

export default function CaseStudy({ project }: { project: Project }) {
  const { palette, story } = project.identity
  const theme = {
    '--cs-accent': palette.accent,
    '--cs-soft': palette.soft,
    '--cs-tint': palette.tint,
    '--cs-deep': palette.deep,
  } as CSSProperties

  return (
    <article style={theme} className="cs-article bg-canvas">
      <CaseChapters key={project.slug} />
      <CaseHero project={project} />
      <CaseOverview project={project} />
      {story.mode === 'journey' && (
        <>
          <CaseJourney title={story.title} lead={story.lead} steps={story.steps} />
          <CaseReport report={story.report} />
          <CaseArchitecture layers={story.layers} architecture={story.architecture} />
        </>
      )}
      {story.mode === 'lifecycle' && (
        <>
          <CaseLifecycle title={story.title} lead={story.lead} steps={story.steps} actions={story.actions} />
          <CasePerformance notes={story.performance} />
        </>
      )}
      {story.mode === 'migration' && (
        <>
          <CaseMigration title={story.title} lead={story.lead} legacyLabel={story.legacyLabel} modernLabel={story.modernLabel} />
          <CaseDelivery story={story} />
        </>
      )}
      <CaseOutcome project={project} next={getNextProject(project.slug)} />
    </article>
  )
}
