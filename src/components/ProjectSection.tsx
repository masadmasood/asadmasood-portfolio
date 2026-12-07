import { ArrowUpRight, Check, Globe, ShieldCheck, Workflow } from 'lucide-react'
import type { Project } from '@/data'

type Props = {
  project: Project
  side: 'left' | 'right'
  bg: string
  dark?: boolean
  onOpenCaseStudy: (project: Project) => void
}

const noteIcons = { vccs: Globe, timesheet: Workflow, 'worker-connect': ShieldCheck } as const

/**
 * 7:5 composition: 7 columns of overlapping content over a full-bleed integrated
 * product background composition anchored toward the 5-column visual side.
 */
export default function ProjectSection({ project, side, bg, dark = false, onOpenCaseStudy }: Props) {
  const contentLeft = side === 'left'
  const NoteIcon = noteIcons[project.id as keyof typeof noteIcons] ?? Globe

  const tone = dark
    ? {
        eyebrow: 'text-accent-soft',
        title: 'text-white',
        subtitle: 'text-white/80',
        body: 'text-white/72',
        highlight: 'text-white/85',
        check: 'text-accent-soft',
        stack: 'text-white/55',
        rule: 'border-white/12',
        primaryBtn: 'btn-light',
        outlineBtn: 'btn-outline-light',
      }
    : {
        eyebrow: 'text-bronze',
        title: 'text-navy',
        subtitle: 'text-navy/80',
        body: 'text-slate',
        highlight: 'text-navy/85',
        check: 'text-accent',
        stack: 'text-muted',
        rule: 'border-navy/10',
        primaryBtn: 'btn-primary',
        outlineBtn: 'btn-outline',
      }

  // Smooth directional scrim so the 7-col content overlaps cleanly on top of the full-bleed background visual
  const scrim = contentLeft
    ? `linear-gradient(to right, ${bg} 0%, ${bg} 36%, color-mix(in srgb, ${bg} 88%, transparent) 50%, color-mix(in srgb, ${bg} 22%, transparent) 64%, transparent 76%)`
    : `linear-gradient(to left, ${bg} 0%, ${bg} 36%, color-mix(in srgb, ${bg} 88%, transparent) 50%, color-mix(in srgb, ${bg} 22%, transparent) 64%, transparent 76%)`

  return (
    <section id={project.id} className="relative overflow-hidden border-t border-black/[0.06]" style={{ background: bg }}>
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
        <OverlayCaption
          icon={NoteIcon}
          text={project.note}
          dark={dark}
          className={contentLeft ? 'bottom-10 right-10' : 'bottom-10 left-10'}
        />
      </div>

      {/* 7-column overlapping content composition */}
      <div className="shell relative z-10 grid py-20 md:py-28 lg:min-h-[46rem] lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-32">
        <div className={`lg:col-span-7 ${contentLeft ? '' : 'lg:col-start-6'}`}>
          <p className={`inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] font-bold uppercase tracking-[0.09em] tabular-nums ${tone.eyebrow}`}>
            <span>{project.index}</span>
            <span aria-hidden className="inline-block h-px w-6 bg-current opacity-60" />
            <span>{project.period}</span>
            <span aria-hidden className="opacity-45">·</span>
            <span className="font-medium normal-case tracking-normal opacity-90">{project.role}</span>
          </p>

          <h3 className={`mt-5 text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.036em] ${tone.title}`}>
            {project.name}
          </h3>
          <p className={`mt-2 text-[1.125rem] font-medium ${tone.subtitle}`}>{project.fullName}</p>

          <p className={`t-lead mt-6 max-w-[36rem] ${tone.body}`}>{project.summary}</p>

          <ul className={`mt-7 max-w-[36rem] space-y-3 border-t pt-6 ${tone.rule}`}>
            {project.highlights.map((item) => (
              <li key={item} className={`flex items-start gap-3 t-small ${tone.highlight}`}>
                <Check size={16} strokeWidth={2.2} aria-hidden className={`mt-1 shrink-0 ${tone.check}`} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className={`mt-6 text-[0.875rem] font-medium ${tone.stack}`}>{project.stack}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenCaseStudy(project)}
              className={`${tone.primaryBtn} group cursor-pointer`}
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
                className={`${tone.outlineBtn} group`}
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
              <a href="#contact" className={`${tone.outlineBtn} group`}>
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
      <div className="relative -mt-6 lg:hidden">
        <img src={project.image} alt="" aria-hidden className="block w-full object-cover" />
        <OverlayCaption icon={NoteIcon} text={project.note} dark={dark} className="bottom-4 left-4" />
      </div>
    </section>
  )
}

function OverlayCaption({
  icon: Icon,
  text,
  dark,
  className,
}: {
  icon: typeof Globe
  text: string
  dark: boolean
  className: string
}) {
  return (
    <p
      className={`absolute z-10 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[0.8125rem] font-medium backdrop-blur-md ${
        dark
          ? 'border border-white/15 bg-ink/70 text-white/90'
          : 'border border-black/[0.08] bg-surface/85 text-navy shadow-[0_8px_24px_-12px_oklch(0_0_0/0.25)]'
      } ${className}`}
    >
      <Icon size={15} strokeWidth={1.85} aria-hidden className={dark ? 'text-accent-soft' : 'text-accent'} />
      <span>{text}</span>
    </p>
  )
}
