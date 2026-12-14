import type { CSSProperties } from 'react'
import type { Project } from '@/types/content'
import { getNextProject } from '@/data/projects'
import { projectScreens } from '@/components/visuals/screens'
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

export default function CaseStudy({ project }: { project: Project }) {
  const next = getNextProject(project.slug)
  const { palette, story, hotspots } = project.identity
  const { architecture, layers, flow } = project.caseStudy
  const Detail = projectScreens[project.slug]?.Detail
  const architectureChapter = <CaseArchitecture layers={layers} architecture={architecture} migration={story.mode === 'migration'} />
  const interfaceChapter = Detail && (
    <CaseHotspots hotspots={hotspots} caption={project.visuals.detailCaption} screenLabel={project.visuals.detail} screen={<Detail />} />
  )
  const theme = {
    '--cs-accent': palette.accent,
    '--cs-soft': palette.soft,
    '--cs-tint': palette.tint,
    '--cs-deep': palette.deep,
  } as CSSProperties

  const chapters =
    story.mode === 'journey' ? (
      <>
        <CaseJourney story={story} steps={flow.steps} />
        <CaseChallenges project={project} />
        {architectureChapter}
        {interfaceChapter}
      </>
    ) : story.mode === 'lifecycle' ? (
      <>
        <CaseLifecycle story={story} steps={flow.steps} />
        {interfaceChapter}
        <CaseChallenges project={project} />
        {architectureChapter}
      </>
    ) : (
      <>
        <CaseMigration story={story} steps={flow.steps} />
        {architectureChapter}
        <CaseChallenges project={project} />
        {interfaceChapter}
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
