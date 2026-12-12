import type { CSSProperties } from 'react'
import type { Project } from '@/types/content'
import { getNextProject } from '@/data/projects'
import CaseArchitecture from './case-architecture'
import CaseChallenges from './case-challenges'
import CaseChapters from './case-chapters'
import CaseHero from './case-hero'
import CaseHotspots from './case-hotspots'
import CaseJourney from './case-journey'
import CaseLifecycle from './case-lifecycle'
import CaseMigration from './case-migration'
import CaseOutcome from './case-outcome'
import CaseOverview from './case-overview'

/**
 * Case study page. Each project carries its own palette (as CSS variables) and storytelling mode,
 * which decides the interactive centrepiece and the order of the chapters around it.
 */
export default function CaseStudy({ project }: { project: Project }) {
  const next = getNextProject(project.slug)
  const { palette, story } = project.identity
  const theme = {
    '--cs-accent': palette.accent,
    '--cs-soft': palette.soft,
    '--cs-tint': palette.tint,
    '--cs-deep': palette.deep,
  } as CSSProperties

  const chapters =
    story.mode === 'journey' ? (
      <>
        <CaseJourney project={project} />
        <CaseChallenges project={project} />
        <CaseArchitecture project={project} />
        <CaseHotspots project={project} />
      </>
    ) : story.mode === 'lifecycle' ? (
      <>
        <CaseLifecycle project={project} />
        <CaseHotspots project={project} />
        <CaseChallenges project={project} />
        <CaseArchitecture project={project} />
      </>
    ) : (
      <>
        <CaseMigration project={project} />
        <CaseArchitecture project={project} />
        <CaseChallenges project={project} />
        <CaseHotspots project={project} />
      </>
    )

  return (
    <article style={theme} className="cs-article bg-canvas">
      <CaseChapters />
      <CaseHero project={project} />
      <CaseOverview project={project} />
      {chapters}
      <CaseOutcome project={project} next={next} />
    </article>
  )
}
