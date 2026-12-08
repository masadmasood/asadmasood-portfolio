import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { EMAIL, projects, type Project } from '@/data'
import RollLabel from './RollLabel'

type Props = {
  project: Project
  onBackToWork: () => void
  onSelectProject: (slug: string) => void
}

/** Dedicated full-page Case Study view (not a modal or slider). */
export default function CaseStudyPage({ project, onBackToWork, onSelectProject }: Props) {
  const currentIdx = projects.findIndex((p) => p.id === project.id)
  const nextProject = projects[(currentIdx + 1) % projects.length]

  return (
    <article className="bg-canvas pt-28 md:pt-36">
      {/* Header */}
      <header className="shell pb-12 md:pb-16">
        <a
          href="/#work"
          onClick={(e) => {
            e.preventDefault()
            onBackToWork()
          }}
          className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-navy"
        >
          <ArrowLeft
            size={16}
            strokeWidth={1.85}
            aria-hidden
            className="transition-transform duration-200 ease-out group-hover:-translate-x-0.5"
          />
          <span>Back to Selected Work</span>
        </a>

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
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary group">
                <RollLabel>Visit Live Site</RollLabel>
                <ArrowUpRight
                  size={17}
                  strokeWidth={2}
                  aria-hidden
                  className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
            <a href={`mailto:${EMAIL}?subject=Project%20Inquiry`} className="btn-outline group">
              <RollLabel>Start a Project</RollLabel>
              <ArrowUpRight
                size={16}
                strokeWidth={1.85}
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>

        {/* Metadata strip */}
        <dl className="mt-12 grid gap-6 rounded-[1.5rem] bg-stone/70 px-6 py-6 sm:grid-cols-3 sm:px-8">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.09em] text-muted">Role</dt>
            <dd className="mt-1.5 font-medium text-navy">{project.role}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.09em] text-muted">Timeline</dt>
            <dd className="mt-1.5 font-medium text-navy tabular-nums">{project.period}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.09em] text-muted">Technology</dt>
            <dd className="mt-1.5 text-sm font-medium text-navy">{project.stack}</dd>
          </div>
        </dl>
      </header>

      {/* Full-width product visual showcase */}
      <div className="bg-[#ebe7df] py-6 md:py-10">
        <div className="shell">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="mx-auto block w-full max-w-5xl object-contain"
          />
        </div>
      </div>

      {/* Structured case-study chapters */}
      <div className="shell py-12 md:py-20">
        <Chapter label="Overview">
          <p className="t-lead text-navy/90">{project.caseStudy.overview}</p>
          <div className="mt-6">
            <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-muted">Who It Serves</h3>
            <p className="mt-2 text-slate">{project.caseStudy.audience}</p>
          </div>
        </Chapter>

        <Chapter label="The Problem">
          <p className="t-lead text-slate">{project.caseStudy.problem}</p>
        </Chapter>

        <Chapter label="Scope & Deliverables">
          <ul className="space-y-3">
            {project.caseStudy.scope.map((item) => (
              <li key={item} className="flex items-start gap-3 text-slate">
                <Check size={17} strokeWidth={2.2} aria-hidden className="mt-1 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter label="Challenges & Solution">
          <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-muted">Key Challenges</h3>
          <ul className="mt-3 space-y-2.5">
            {project.caseStudy.challenges.map((c) => (
              <li key={c} className="flex items-start gap-3 text-slate">
                <span aria-hidden className="mt-[0.65rem] h-px w-4 shrink-0 bg-bronze" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
          <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.08em] text-muted">Solution</h3>
          <p className="t-lead mt-2 text-navy/90">{project.caseStudy.solution}</p>
          <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.08em] text-muted">Technical Architecture</h3>
          <p className="mt-2 text-slate">{project.caseStudy.architecture}</p>
        </Chapter>

        <Chapter label="Outcome & Reflections">
          <p className="t-lead text-navy/90">{project.caseStudy.outcome}</p>
          <div className="mt-7 rounded-2xl bg-stone/70 px-5 py-4">
            <h3 className="text-sm font-bold uppercase tracking-[0.08em] text-muted">Limitations</h3>
            <p className="mt-1.5 t-small text-slate">{project.caseStudy.limitations}</p>
          </div>
          <h3 className="mt-8 text-sm font-bold uppercase tracking-[0.08em] text-muted">Key Learnings</h3>
          <ul className="mt-3 space-y-2.5">
            {project.caseStudy.learnings.map((l) => (
              <li key={l} className="flex items-start gap-3 text-slate">
                <span aria-hidden className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-navy" />
                <span>{l}</span>
              </li>
            ))}
          </ul>
        </Chapter>
      </div>

      {/* Next Case Study navigation */}
      <div className="bg-surface pb-8 pt-16 md:pt-20">
        <div className="shell flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="t-eyebrow tabular-nums">Next Case Study · {nextProject.index}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.032em] text-navy md:text-4xl">{nextProject.name}</h2>
            <p className="mt-1.5 text-slate">{nextProject.fullName}</p>
          </div>
          <a
            href={`/work/${nextProject.id}`}
            onClick={(e) => {
              e.preventDefault()
              onSelectProject(nextProject.id)
            }}
            className="btn-primary group self-start sm:self-center"
          >
            <RollLabel>Read Next Case Study</RollLabel>
            <ArrowRight
              size={17}
              strokeWidth={2}
              aria-hidden
              className="transition-transform duration-200 ease-out group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </article>
  )
}

function Chapter({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 py-12 md:grid-cols-12 md:gap-8 md:py-16">
      <div className="md:col-span-4">
        <h2 className="text-lg font-bold tracking-[-0.02em] text-navy">{label}</h2>
      </div>
      <div className="max-w-[42rem] md:col-span-7 md:col-start-6">{children}</div>
    </section>
  )
}
