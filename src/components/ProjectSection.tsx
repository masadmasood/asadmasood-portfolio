import { ArrowUpRight, Check, Globe, ShieldCheck, Workflow } from 'lucide-react'
import type { Project } from '@/data'

type Props = {
  project: Project
  side: 'left' | 'right'
  isFirst?: boolean
  onOpenCaseStudy: (project: Project) => void
}

const noteIcons = { vccs: Globe, timesheet: Workflow, 'worker-connect': ShieldCheck } as const
const WORK_BG = '#ebe7df'

/**
 * Seamless project showcase inside the unified Selected Work section.
 * 7:5 composition: 7 columns of overlapping content over a full-bleed integrated
 * background mockup on the exact same continuous stone canvas (no section breaks, no cards).
 */
export default function ProjectSection({ project, side, isFirst = false, onOpenCaseStudy }: Props) {
  const contentLeft = side === 'left'
  const NoteIcon = noteIcons[project.id as keyof typeof noteIcons] ?? Globe

  // Smooth directional scrim so 7-col content overlaps cleanly on top of the full-bleed mockup
  const scrim = contentLeft
    ? `linear-gradient(to right, ${WORK_BG} 0%, ${WORK_BG} 36%, color-mix(in srgb, ${WORK_BG} 88%, transparent) 50%, color-mix(in srgb, ${WORK_BG} 20%, transparent) 64%, transparent 78%)`
    : `linear-gradient(to left, ${WORK_BG} 0%, ${WORK_BG} 36%, color-mix(in srgb, ${WORK_BG} 88%, transparent) 50%, color-mix(in srgb, ${WORK_BG} 20%, transparent) 64%, transparent 78%)`

  // Soft vertical edge feather so the mockup melts cleanly into the continuous canvas
  const verticalFeather = `linear-gradient(to bottom, ${WORK_BG} 0%, transparent 10%, transparent 90%, ${WORK_BG} 100%)`

  return (
    <article id={project.id} className="relative overflow-hidden">
      {!isFirst && (
        <div className="shell">
          <div aria-hidden className="h-px w-full bg-navy/[0.09]" />
        </div>
      )}

      {/* Full-bleed integrated background product mockup (desktop) */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <img
          src={project.image}
          alt={project.imageAlt}
          className={`absolute inset-y-0 h-full w-[76%] object-contain ${
            contentLeft ? 'right-[-2%] object-right' : 'left-[-2%] object-left'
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

      {/* 7-column overlapping content composition */}
      <div className="shell relative z-10 grid py-16 md:py-24 lg:min-h-[43rem] lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-28">
        <div className={`lg:col-span-7 ${contentLeft ? '' : 'lg:col-start-6'}`}>
          <p className="inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] font-bold uppercase tracking-[0.09em] text-bronze tabular-nums">
            <span>{project.index}</span>
            <span aria-hidden className="inline-block h-px w-6 bg-current opacity-60" />
            <span>{project.period}</span>
            <span aria-hidden className="opacity-45">·</span>
            <span className="font-medium normal-case tracking-normal opacity-90">{project.role}</span>
          </p>

          <h3 className="mt-5 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.036em] text-navy">
            {project.name}
          </h3>
          <p className="mt-2 text-[1.125rem] font-medium text-navy/80">{project.fullName}</p>

          <p className="t-lead mt-6 max-w-[36rem] text-slate">{project.summary}</p>

          <ul className="mt-7 max-w-[36rem] space-y-3 border-t border-navy/10 pt-6">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 t-small text-navy/85">
                <Check size={16} strokeWidth={2.2} aria-hidden className="mt-1 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[0.875rem] font-medium text-muted">{project.stack}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className="btn-primary group cursor-pointer"
            >
              <span>View Case Study</span>
              <ArrowUpRight
                size={17}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>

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
                <span>Discuss Similar Build</span>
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
