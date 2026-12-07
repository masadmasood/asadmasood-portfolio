import { ArrowUpRight, Globe, ShieldCheck, Workflow } from 'lucide-react'
import type { Project } from '@/data'

type Props = {
  project: Project
  side: 'left' | 'right'
  bg: string
  dark?: boolean
}

const noteIcons = { vccs: Globe, timesheet: Workflow, 'worker-connect': ShieldCheck } as const

/** 5:7 split: copy on five columns, product visual bleeding through the other seven. */
export default function ProjectSection({ project, side, bg, dark = false }: Props) {
  const imageRight = side === 'right'
  const NoteIcon = noteIcons[project.id as keyof typeof noteIcons] ?? Globe
  const tone = dark
    ? { title: 'text-white', body: 'text-white/70', meta: 'text-steel-light', link: 'text-white' }
    : { title: 'text-navy', body: 'text-slate', meta: 'text-steel', link: 'text-navy' }
  const fade = `linear-gradient(to ${imageRight ? 'right' : 'left'}, transparent 0%, #000 20%)`

  return (
    <section id={project.id} className="relative overflow-hidden" style={{ background: bg }}>
      {/* desktop visual: part of the section background */}
      <div
        className={`pointer-events-none absolute inset-y-0 hidden w-[64%] items-center md:flex ${
          imageRight ? 'right-[-6%]' : 'left-[-6%]'
        }`}
      >
        <div className="relative w-full">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="w-full"
            style={{ maskImage: fade, WebkitMaskImage: fade }}
          />
          <Note icon={NoteIcon} text={project.note} dark={dark} className={imageRight ? 'left-[22%] bottom-[12%]' : 'right-[18%] bottom-[12%]'} />
        </div>
      </div>

      <div className="shell relative grid py-24 md:min-h-[46rem] md:grid-cols-12 md:items-center md:gap-8 md:py-32 lg:min-h-[50rem]">
        <div className={`md:col-span-5 ${imageRight ? '' : 'md:col-start-8'}`}>
          <p className={`font-medium ${tone.meta}`}>{project.name}</p>
          <h3 className={`t-h3 mt-4 ${tone.title}`}>{project.statement}</h3>
          <p className={`mt-6 max-w-[30rem] ${tone.body}`}>{project.summary}</p>
          <p className={`t-small mt-6 ${tone.body}`}>{project.meta}</p>

          <div className={`mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 ${tone.link}`}>
            <a href={`#case-${project.id}`} className="link-arrow">
              View case study
              <span className="arrow-dot">
                <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden />
              </span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-1.5 font-medium ${tone.body} hover:opacity-100`}
              >
                Visit live site
                <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* mobile visual */}
      <div className="relative -mt-4 pb-6 md:hidden">
        <img src={project.image} alt="" aria-hidden loading="lazy" className="ml-[-8%] w-[125%] max-w-none" />
        <Note icon={NoteIcon} text={project.note} dark={dark} className="bottom-[10%] left-5" />
      </div>
    </section>
  )
}

function Note({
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
      className={`absolute flex items-center gap-2.5 rounded-full py-2 pl-2 pr-4 text-[0.875rem] font-medium backdrop-blur-md ${
        dark
          ? 'border border-white/15 bg-white/10 text-white'
          : 'border border-white bg-white/70 text-navy shadow-[0_12px_30px_-14px_rgba(20,29,49,0.35)]'
      } ${className}`}
    >
      <span className={`grid size-7 place-items-center rounded-full ${dark ? 'bg-white/15' : 'bg-navy text-white'}`}>
        <Icon size={14} strokeWidth={2} aria-hidden />
      </span>
      {text}
    </p>
  )
}
