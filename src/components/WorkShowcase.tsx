import { useEffect, useRef } from 'react'
import { ArrowUpRight, Globe, ShieldCheck, Workflow } from 'lucide-react'
import { EMAIL, projects, type Project } from '@/data'
import Reveal from './Reveal'
import RollLabel from './RollLabel'
import SplitText from './SplitText'

const noteIcons = { vccs: Globe, timesheet: Workflow, 'worker-connect': ShieldCheck } as const

type Props = { onOpenCaseStudy: (slug: string) => void }

/**
 * Projects on full-width sheets that pin while scrolling; each next project slides up
 * and stacks over the previous one, which settles back slightly.
 */
export default function WorkShowcase({ onOpenCaseStudy }: Props) {
  const sheetRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    const update = () => {
      raf = 0
      const sheets = sheetRefs.current
      sheets.forEach((sheet, i) => {
        const inner = sheet?.querySelector<HTMLElement>('[data-sheet-inner]')
        if (!sheet || !inner) return
        const h = sheet.offsetHeight
        // Pin tall sheets by their bottom edge so nothing (like the buttons) is ever hidden.
        sheet.style.top = desktop.matches ? `${Math.min(0, window.innerHeight - h)}px` : ''
        const next = sheets[i + 1]
        if (!desktop.matches || reduce.matches || !next) {
          inner.style.transform = ''
          inner.style.opacity = ''
          return
        }
        const covered = Math.min(1, Math.max(0, 1 - next.getBoundingClientRect().top / h))
        inner.style.transform = `scale(${(1 - covered * 0.07).toFixed(4)}) translate3d(0, ${(-covered * 40).toFixed(1)}px, 0)`
        inner.style.opacity = String(1 - covered * 0.55)
      })
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-surface pb-16 pt-24 md:pt-32 lg:pb-0">
      <div className="shell">
        <Reveal>
          <p className="t-eyebrow">Selected Work</p>
        </Reveal>
        <SplitText id="work-title" text="Products Built for Real, Everyday Use." className="t-h2 mt-4 max-w-[18ch]" />
        <Reveal delay={160}>
          <p className="t-lead mt-5 max-w-[38rem] text-slate">
            Three production systems across AI guidance, enterprise approvals, and public-sector workforce operations.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 md:mt-16">
        {projects.map((project, i) => (
          <article
            key={project.id}
            id={project.id}
            ref={(el) => {
              sheetRefs.current[i] = el
            }}
            className="relative lg:sticky lg:top-0"
            style={{ zIndex: i + 1 }}
          >
            <div
              className={`relative overflow-hidden bg-surface lg:flex lg:min-h-screen lg:items-center ${
                i > 0 ? 'lg:rounded-t-[2.75rem] lg:shadow-[0_-30px_60px_-34px_rgb(22_34_56/0.28)]' : ''
              }`}
            >
              <div data-sheet-inner className="w-full origin-top py-14 will-change-transform lg:py-24">
                <Scene project={project} imageLeft={i % 2 === 1} onOpenCaseStudy={onOpenCaseStudy} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Scene({
  project,
  imageLeft,
  onOpenCaseStudy,
}: {
  project: Project
  imageLeft: boolean
  onOpenCaseStudy: (slug: string) => void
}) {
  const NoteIcon = noteIcons[project.id as keyof typeof noteIcons] ?? Globe
  const builtFor = project.client === 'My Own Product' ? 'My Own Product' : `Built for ${project.client}`

  return (
    <div className="shell relative grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
      {/* background index, aligned to the visual's top edge */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -top-10 hidden select-none text-[clamp(8rem,14vw,13rem)] font-bold leading-none tracking-[-0.07em] text-navy/[0.04] lg:block ${
          imageLeft ? 'left-[clamp(1.25rem,4.5vw,4rem)]' : 'right-[clamp(1.25rem,4.5vw,4rem)]'
        }`}
      >
        {project.index}
      </span>

      {/* 7 columns of content */}
      <div className={`relative z-10 lg:col-span-7 ${imageLeft ? 'lg:order-2 lg:pl-14' : 'lg:pr-12'}`}>
        <Reveal>
          <p className="flex items-center gap-3 text-[0.8125rem] font-bold uppercase tracking-[0.1em]">
            <span className="text-navy tabular-nums">{project.index}</span>
            <span aria-hidden className="h-px w-8 bg-accent/40" />
            <span className="text-accent">{project.sector}</span>
          </p>
        </Reveal>

        <SplitText
          as="h3"
          text={project.name}
          delay={60}
          className="mt-5 text-[clamp(2.75rem,5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.045em] text-navy"
        />

        <Reveal delay={120}>
          <p className="mt-3 text-[1.0625rem] font-medium text-navy/65">{builtFor}</p>
          <p className="mt-6 max-w-[33rem] text-[1.1875rem] font-medium leading-[1.55] text-navy/90 [text-wrap:pretty]">
            {project.statement}
          </p>
        </Reveal>

        <Reveal delay={200}>
          <dl className="mt-8 grid max-w-[33rem] grid-cols-[1fr_auto] gap-x-10 gap-y-6">
            <div>
              <dt className="text-[0.8125rem] font-medium text-muted">Role</dt>
              <dd className="mt-1 text-[1rem] font-bold leading-snug text-navy">{project.role}</dd>
            </div>
            <div>
              <dt className="text-[0.8125rem] font-medium text-muted">Timeline</dt>
              <dd className="mt-1 text-[1rem] font-bold leading-snug text-accent tabular-nums">
                <span className="block">{project.start}</span>
                <span className="block text-navy/55">to {project.end}</span>
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[0.8125rem] font-medium text-muted">Built With</dt>
              <dd className="mt-1 text-[0.9375rem] font-medium leading-snug text-navy/85">{project.stack}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={`/work/${project.id}`}
              onClick={(e) => {
                e.preventDefault()
                onOpenCaseStudy(project.id)
              }}
              className="btn-primary group"
            >
              <RollLabel>View Case Study</RollLabel>
              <ArrowUpRight
                size={17}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-outline group">
                <RollLabel>Visit Live Site</RollLabel>
                <ArrowUpRight size={16} strokeWidth={1.85} aria-hidden />
              </a>
            ) : (
              <a href={`mailto:${EMAIL}?subject=Project%20Inquiry`} className="btn-outline group">
                <RollLabel>Start a Similar Project</RollLabel>
                <ArrowUpRight size={16} strokeWidth={1.85} aria-hidden />
              </a>
            )}
          </div>
        </Reveal>
      </div>

      {/* 5 columns: floating product visual bleeding off the page edge */}
      <div className={`relative lg:col-span-5 ${imageLeft ? 'lg:order-1' : ''}`}>
        <Reveal delay={100}>
          <div className="relative">
            <img
              src={project.floatImage}
              alt={project.imageAlt}
              loading="lazy"
              className={`block w-[112%] max-w-none sm:w-full lg:w-[165%] ${
                imageLeft ? '-ml-[6%] sm:ml-0 lg:-ml-[65%]' : '-ml-[6%] sm:ml-0'
              }`}
            />
            <p
              className={`float-a absolute bottom-[4%] inline-flex items-center gap-2.5 rounded-full bg-white/90 px-4 py-2.5 text-[0.8125rem] font-medium text-navy shadow-[0_16px_36px_-16px_rgb(22_34_56/0.4)] backdrop-blur-md ${
                imageLeft ? 'right-2 lg:right-4' : 'left-2 lg:left-4'
              }`}
            >
              <NoteIcon size={15} strokeWidth={1.85} aria-hidden className="text-accent" />
              {project.note}
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
