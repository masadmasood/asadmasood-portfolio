import Link from 'next/link'
import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import type { Project } from '@/types/content'
import { getNextProject } from '@/data/projects'
import { sectionCopy } from '@/data/sections'
import { routes } from '@/lib/routes'
import ArrowRoll from '@/components/ui/arrow-roll'
import ButtonLink from '@/components/ui/button-link'
import Reveal from '@/components/ui/reveal'
import CaseStudyArchitecture from './case-study-architecture'
import CaseStudyFlow from './case-study-flow'
import CaseStudyGallery from './case-study-gallery'
import CaseStudyStage from './case-study-stage'

const META_LABEL = 'text-xs font-bold uppercase tracking-[0.09em] text-muted'
const SUBHEADING = 'text-sm font-bold uppercase tracking-[0.08em] text-muted'

/** Full case study: overview, problem, flow, scope, solution, architecture, interfaces and outcome. */
export default function CaseStudy({ project }: { project: Project }) {
  const nextProject = getNextProject(project.slug)
  const { caseStudy } = project

  return (
    <article className="glass-clear bg-canvas pt-28 md:pt-36">
      <header className="shell pb-12 md:pb-16">
        <Link
          href={routes.section('work')}
          className="group -my-2 inline-flex items-center gap-2 py-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-navy"
        >
          <ArrowRoll direction="left" size={16} strokeWidth={1.85} />
          <span>Back to Selected Work</span>
        </Link>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="t-eyebrow tabular-nums">
              Case Study {project.index} · {project.period}
            </p>
            <h1 className="t-display mt-5">{project.name}</h1>
            <p className="mt-3 text-xl font-medium text-navy/80 md:text-2xl">{project.fullName}</p>
            <p className="t-lead mt-6 max-w-[40rem] text-slate">{project.statement}</p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            {project.liveUrl && (
              <ButtonLink href={project.liveUrl} external>
                Visit Live Site
              </ButtonLink>
            )}
            <ButtonLink href={routes.section('contact')} variant="outline" arrow="right">
              Start a Project
            </ButtonLink>
          </div>
        </div>

        <dl className="glass-panel mt-12 grid gap-6 rounded-[1.5rem] bg-stone/70 px-6 py-6 sm:grid-cols-3 sm:px-8">
          <div>
            <dt className={META_LABEL}>Role</dt>
            <dd className="mt-1.5 font-medium text-navy">{project.role}</dd>
          </div>
          <div>
            <dt className={META_LABEL}>Timeline</dt>
            <dd className="mt-1.5 font-medium text-navy tabular-nums">
              {project.period} · {project.duration}
            </dd>
          </div>
          <div>
            <dt className={META_LABEL}>Technology</dt>
            <dd className="mt-1.5 text-sm font-medium text-navy">{project.stack}</dd>
          </div>
        </dl>
      </header>

      <CaseStudyStage project={project} />

      <div className="shell py-12 md:py-20">
        {/* three headline outcomes, scannable before the long read */}
        <section aria-label={sectionCopy.caseStudy.highlights} className="grid gap-4 pb-6 sm:grid-cols-3 md:gap-5">
          {project.points.map((point, index) => (
            <Reveal key={point} delay={index * 90} className="h-full">
              <div className="glass-panel h-full rounded-[1.25rem] border border-line bg-surface p-6">
                <span className="text-[0.8125rem] font-bold tabular-nums text-detail">{String(index + 1).padStart(2, '0')}</span>
                <p className="mt-3 text-[1.0625rem] font-bold leading-snug tracking-[-0.015em] text-navy">{point}</p>
              </div>
            </Reveal>
          ))}
        </section>

        <Chapter title="Overview">
          <p className="t-lead text-navy/90">{caseStudy.overview}</p>
          <div className="mt-6">
            <h3 className={SUBHEADING}>Who It Serves</h3>
            <p className="mt-2 text-slate">{caseStudy.audience}</p>
          </div>
        </Chapter>

        <Chapter title="The Problem">
          <p className="t-lead text-slate">{caseStudy.problem}</p>
        </Chapter>

        <CaseStudyFlow flow={caseStudy.flow} />

        <Chapter title="Scope & Deliverables">
          <ul className="space-y-3">
            {caseStudy.scope.map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate">
                <Check size={17} strokeWidth={2.2} aria-hidden className="mt-1 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter title="Challenges & Solution">
          <h3 className={SUBHEADING}>Key Challenges</h3>
          <BulletList items={caseStudy.challenges} marker={<span aria-hidden className="mt-[0.65rem] h-px w-4 shrink-0 bg-detail" />} />
          <h3 className={`mt-8 ${SUBHEADING}`}>Solution</h3>
          <p className="t-lead mt-2 text-navy/90">{caseStudy.solution}</p>
          <h3 className={`mt-8 ${SUBHEADING}`}>Technical Architecture</h3>
          <p className="mt-2 text-slate">{caseStudy.architecture}</p>
        </Chapter>

        <CaseStudyArchitecture layers={caseStudy.layers} />

        <CaseStudyGallery project={project} />

        <Chapter title="Outcome & Reflections">
          <p className="t-lead text-navy/90">{caseStudy.outcome}</p>
          <div className="glass-panel mt-7 rounded-2xl bg-stone/70 px-5 py-4">
            <h3 className={SUBHEADING}>Limitations</h3>
            <p className="t-small mt-1.5 text-slate">{caseStudy.limitations}</p>
          </div>
          <h3 className={`mt-8 ${SUBHEADING}`}>Key Learnings</h3>
          <BulletList
            items={caseStudy.learnings}
            marker={<span aria-hidden className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-navy" />}
          />
        </Chapter>
      </div>

      <nav aria-label="Next case study" className="glass-clear bg-surface pb-8 pt-16 md:pt-20">
        <div className="shell flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="t-eyebrow tabular-nums">Next Case Study · {nextProject.index}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.032em] text-navy md:text-4xl">{nextProject.name}</h2>
            <p className="mt-1.5 text-slate">{nextProject.fullName}</p>
          </div>
          <ButtonLink href={routes.project(nextProject.slug)} arrow="right" className="self-start sm:self-center">
            Read Next Case Study
          </ButtonLink>
        </div>
      </nav>
    </article>
  )
}

function Chapter({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 py-12 md:grid-cols-12 md:gap-8 md:py-16">
      <div className="md:col-span-4">
        <h2 className="text-lg font-bold tracking-[-0.02em] text-navy">{title}</h2>
      </div>
      <div className="max-w-[42rem] md:col-span-7 md:col-start-6">{children}</div>
    </section>
  )
}

function BulletList({ items, marker }: { items: string[]; marker: ReactNode }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-slate">
          {marker}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
