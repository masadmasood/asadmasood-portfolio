import { useEffect, useRef } from 'react'
import { ArrowUpRight, Globe, ShieldCheck, Workflow } from 'lucide-react'
import { EMAIL, projects, type Project } from '@/data'
import Reveal from './Reveal'
import ArrowRoll from './ArrowRoll'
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
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const clamp = (v: number) => Math.min(1, Math.max(0, v))
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const sheets = sheetRefs.current
      // 1) read everything first (one layout pass) ...
      const pins = sheets.map((sheet) => (sheet ? Math.min(0, vh - sheet.offsetHeight) : 0))
      const tops = sheets.map((sheet) => (sheet ? sheet.getBoundingClientRect().top : 0))
      // 2) ... then write, touching the DOM only when a value actually changes
      const set = (el: HTMLElement, prop: 'top' | 'transform' | 'opacity' | 'backgroundColor', value: string) => {
        if (el.style[prop] !== value) el.style[prop] = value
      }
      sheets.forEach((sheet, i) => {
        if (!sheet) return
        set(sheet, 'top', `${pins[i]}px`)
        const surface = sheet.firstElementChild as HTMLElement | null
        const inner = sheet.querySelector<HTMLElement>('[data-sheet-inner]')
        if (!surface || !inner) return
        if (reduce.matches) {
          set(inner, 'transform', '')
          set(inner, 'opacity', '')
          set(surface, 'backgroundColor', '')
          return
        }
        // 0 → 1 while this sheet rises into view: complete once its top is 30% down the screen,
        // i.e. by the time the sheet fills the viewport (not after its whole pinned travel)
        const enter = i === 0 ? 1 : clamp((vh - tops[i]) / (vh * 0.7))
        // 0 → 1 while the next sheet rises over this one, on the same scale
        const covered = i + 1 < sheets.length ? clamp((vh - tops[i + 1]) / (vh * 0.7)) : 0

        // whole-pixel translate + opacity only (no scaling) keeps text perfectly crisp
        const y = Math.round((1 - enter) * 56 - covered * 28)
        set(inner, 'transform', `translate3d(0px, ${y}px, 0px)`)
        set(inner, 'opacity', ((0.45 + 0.55 * enter) * (1 - covered * 0.5)).toFixed(2))
        // the arriving sheet is near-solid from the start and settles into pure white
        set(surface, 'backgroundColor', i === 0 ? '' : `rgba(255, 255, 255, ${(0.9 + 0.1 * enter).toFixed(2)})`)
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
    <section id="work" aria-labelledby="work-title" className="relative z-10 bg-surface pt-24 md:pt-32">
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
            className="sticky top-0"
            style={{ zIndex: i + 1 }}
          >
            <div
              className={`relative flex min-h-screen items-center overflow-hidden bg-surface ${
                i > 0 ? 'shadow-[0_-40px_80px_-40px_rgb(22_34_56/0.3)]' : ''
              }`}
            >
              <div data-sheet-inner className="w-full pb-16 pt-24 lg:pb-24 lg:pt-28">
                <Scene project={project} imageLeft={i % 2 === 1} onOpenCaseStudy={onOpenCaseStudy} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

// intrinsic sizes of the product visuals, so space is reserved before they load (no layout jump)
const FLOAT_SIZE: Record<string, [number, number]> = {
  vccs: [1112, 787],
  timesheet: [1175, 833],
  'worker-connect': [1099, 845],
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
  const builtFor = project.client === 'My Own Product' ? 'My own product' : `Built for ${project.client}`

  return (
    <div className="shell relative grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
      {/* 7 columns of content */}
      <div className={`relative z-10 isolate lg:col-span-7 ${imageLeft ? 'lg:order-2 lg:pl-6' : 'lg:pr-2'}`}>
        {/* oversized index, always above the text */}
        <span
          aria-hidden
          className={`pointer-events-none absolute -top-[0.62em] -z-10 select-none text-[clamp(6.5rem,11vw,10.5rem)] font-bold leading-none tracking-[-0.07em] text-navy/[0.05] tabular-nums left-0 ${
            imageLeft ? 'lg:left-6' : ''
          }`}
        >
          {project.index}
        </span>
        <Reveal>
          <p className="flex items-center gap-3 text-[0.8125rem] font-bold uppercase tracking-[0.1em]">
            <span aria-hidden className="h-px w-8 bg-accent/50" />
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
          <p className="mt-3 text-[1.0625rem] font-medium text-navy/70">
            {project.fullName}
            <span className="text-muted"> · {builtFor}</span>
          </p>
          <p className="mt-6 max-w-[34rem] text-[1.1875rem] font-medium leading-[1.55] text-navy/90 [text-wrap:pretty]">
            {project.statement}
          </p>
          <ul className="mt-5 max-w-[34rem] space-y-2">
            {project.points.map((point) => (
              <li key={point} className="flex items-baseline gap-3 text-[0.9375rem] leading-relaxed text-slate">
                <span aria-hidden className="relative -top-[0.2em] h-px w-3.5 shrink-0 bg-detail" />
                {point}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={200}>
          <dl className="mt-8 grid max-w-[34rem] grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-[auto_1fr_auto]">
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-[0.8125rem] font-medium text-muted">Role</dt>
              <dd className="mt-1 text-[0.9375rem] font-bold leading-snug text-navy">{project.role}</dd>
            </div>
            <div>
              <dt className="text-[0.8125rem] font-medium text-muted">Timeline</dt>
              <dd className="mt-1 flex items-center gap-2.5 text-[0.9375rem] font-bold text-navy tabular-nums">
                <span className="whitespace-nowrap">{project.start}</span>
                <span aria-hidden className="relative h-px w-6 shrink-0 bg-accent/60 sm:w-8">
                  <span className="absolute -left-0.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-accent" />
                  <span className="absolute -right-0.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full border border-accent bg-surface" />
                </span>
                <span className="whitespace-nowrap">{project.end}</span>
              </dd>
            </div>
            <div>
              <dt className="text-[0.8125rem] font-medium text-muted">Duration</dt>
              <dd className="mt-1 whitespace-nowrap text-[0.9375rem] font-bold text-accent">{project.duration}</dd>
            </div>
            <div className="col-span-2 sm:col-span-3">
              <dt className="text-[0.8125rem] font-medium text-muted">Built With</dt>
              <dd className="mt-1 text-[0.9375rem] font-medium leading-snug text-navy/85">{project.stack}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={260}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`/work/${project.id}`}
              onClick={(e) => {
                e.preventDefault()
                onOpenCaseStudy(project.id)
              }}
              className="btn-primary group"
            >
              <RollLabel>View Case Study</RollLabel>
              <ArrowRoll icon={ArrowUpRight} size={17} strokeWidth={2} />
            </a>
            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-outline group">
                <RollLabel>Visit Live Site</RollLabel>
                <ArrowRoll icon={ArrowUpRight} size={16} strokeWidth={1.85} />
              </a>
            ) : (
              <a href={`mailto:${EMAIL}?subject=Project%20Inquiry`} className="btn-outline group">
                <RollLabel>Start a Similar Project</RollLabel>
                <ArrowRoll icon={ArrowUpRight} size={16} strokeWidth={1.85} />
              </a>
            )}
          </div>
        </Reveal>
      </div>

      {/* 5 columns: floating product visual bleeding off the page edge */}
      <div className={`relative lg:col-span-5 ${imageLeft ? 'lg:order-1' : ''}`}>
        <Reveal
          delay={100}
          className={`reveal-soft w-[112%] max-w-none sm:w-full lg:w-[165%] ${imageLeft ? '-ml-[6%] sm:ml-0 lg:-ml-[65%]' : '-ml-[6%] sm:ml-0'}`}
        >
          <div className="relative">
            <img
              src={project.floatImage}
              alt={project.imageAlt}
              width={FLOAT_SIZE[project.id]?.[0]}
              height={FLOAT_SIZE[project.id]?.[1]}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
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
