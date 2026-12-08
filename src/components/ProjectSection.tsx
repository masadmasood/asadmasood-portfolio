import { ArrowUpRight, Globe, ShieldCheck, Workflow } from 'lucide-react'
import type { Project } from '@/data'

type Props = {
  project: Project
  side: 'left' | 'right'
  isFirst?: boolean
  onOpenCaseStudy: (slug: string) => void
}

const noteIcons = { vccs: Globe, timesheet: Workflow, 'worker-connect': ShieldCheck } as const
const WORK_BG = '#ebe7df'

/**
 * Exhibition-grade project showcase inside the unified Selected Work section.
 * 7:5 composition: 7 columns of crisp overlapping editorial content over a bold,
 * full-clarity integrated background product showcase — zero cards, zero muddy scrims.
 */
export default function ProjectSection({ project, side, isFirst = false, onOpenCaseStudy }: Props) {
  const contentLeft = side === 'left'
  const NoteIcon = noteIcons[project.id as keyof typeof noteIcons] ?? Globe

  // Tight, clean directional feather so text has razor contrast while the mockup stays 100% crisp
  const scrim = contentLeft
    ? `linear-gradient(to right, ${WORK_BG} 0%, ${WORK_BG} 26%, color-mix(in srgb, ${WORK_BG} 84%, transparent) 42%, transparent 56%)`
    : `linear-gradient(to left, ${WORK_BG} 0%, ${WORK_BG} 26%, color-mix(in srgb, ${WORK_BG} 84%, transparent) 42%, transparent 56%)`

  const verticalFeather = `linear-gradient(to bottom, ${WORK_BG} 0%, transparent 8%, transparent 92%, ${WORK_BG} 100%)`

  return (
    <article id={project.id} className="group/proj relative overflow-hidden">
      {!isFirst && (
        <div className="shell">
          <div aria-hidden className="h-px w-full bg-navy/[0.09]" />
        </div>
      )}

      {/* Full-bleed integrated background product visual (desktop) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <img
          src={project.image}
          alt={project.imageAlt}
          className={`absolute inset-y-0 h-full w-[78%] object-contain transition-transform duration-700 ease-out group-hover/proj:scale-[1.018] ${
            contentLeft ? 'right-[-1%] object-right' : 'left-[-1%] object-left'
          }`}
        />
        <div className="absolute inset-0" style={{ background: scrim }} />
        <div className="absolute inset-0" style={{ background: verticalFeather }} />
        <OverlayCaption
          icon={NoteIcon}
          text={project.note}
          className={contentLeft ? 'bottom-10 right-10' : 'bottom-10 left-10'}
        />
      </div>

      {/* 7-column overlapping editorial content — tight, punchy, scannable */}
      <div className="shell relative z-10 grid py-16 md:py-24 lg:min-h-[40rem] lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-24">
        <div className={`lg:col-span-7 ${contentLeft ? '' : 'lg:col-start-6'}`}>
          <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] font-bold uppercase tracking-[0.09em] text-bronze tabular-nums">
            <span>{project.index}</span>
            <span aria-hidden className="inline-block h-px w-6 bg-current opacity-60" />
            <span>{project.period}</span>
            <span aria-hidden className="opacity-45">·</span>
            <span className="font-medium normal-case tracking-normal opacity-90">{project.role}</span>
          </p>

          <h3 className="mt-4 text-[clamp(2.35rem,4.2vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.038em] text-navy">
            {project.name}
          </h3>
          <p className="mt-2 text-[1.0625rem] font-medium text-navy/75">{project.fullName}</p>

          <p className="mt-5 max-w-[32rem] text-[1.125rem] font-medium leading-[1.5] text-navy/90">
            {project.statement}
          </p>

          <ul className="mt-6 max-w-[33rem] space-y-2 border-t border-navy/10 pt-5">
            {project.highlights.slice(0, 2).map((item) => (
              <li key={item} className="flex items-start gap-3 t-small text-slate">
                <span aria-hidden className="mt-[0.55rem] h-px w-3.5 shrink-0 bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={`/work/${project.id}`}
              onClick={(e) => {
                e.preventDefault()
                onOpenCaseStudy(project.id)
              }}
              className="btn-primary group"
            >
              <span>View Case Study</span>
              <ArrowUpRight
                size={17}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-outline group"
              >
                <span>Visit Live Site</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.85}
                  aria-hidden
                  className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            ) : (
              <a href="#contact" className="btn-outline group">
                <span>Start Similar Project</span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.85}
                  aria-hidden
                  className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Mobile & tablet full-bleed product background reveal below copy */}
      <div className="relative -mt-4 pb-8 lg:hidden">
        <img src={project.image} alt="" aria-hidden className="block w-full object-cover" />
        <OverlayCaption icon={NoteIcon} text={project.note} className="bottom-10 left-4" />
      </div>
    </article>
  )
}

function OverlayCaption({
  icon: Icon,
  text,
  className,
}: {
  icon: typeof Globe
  text: string
  className: string
}) {
  return (
    <p
      className={`absolute z-10 inline-flex items-center gap-2.5 rounded-full border border-black/[0.08] bg-surface/85 px-4 py-2 text-[0.8125rem] font-medium text-navy shadow-[0_8px_24px_-12px_oklch(0_0_0/0.22)] backdrop-blur-md ${className}`}
    >
      <Icon size={15} strokeWidth={1.85} aria-hidden className="text-accent" />
      <span>{text}</span>
    </p>
  )
}
