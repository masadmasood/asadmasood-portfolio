import { useEffect, useRef } from 'react'
import { ArrowUpRight, Globe, ShieldCheck, Workflow } from 'lucide-react'
import { EMAIL, projects, type Project } from '@/data'
import Reveal from './Reveal'
import RollLabel from './RollLabel'

const noteIcons = { vccs: Globe, timesheet: Workflow, 'worker-connect': ShieldCheck } as const

type Props = { onOpenCaseStudy: (slug: string) => void }

/** Open editorial scenes — no cards, no panels. Floating product UIs bleed off the page edge. */
export default function WorkShowcase({ onOpenCaseStudy }: Props) {
  return (
    <section id="work" aria-labelledby="work-title" className="relative overflow-hidden bg-surface pb-28 pt-24 md:pb-40 md:pt-32">
      <div className="shell">
        <Reveal>
          <p className="t-eyebrow">Selected Work</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 id="work-title" className="t-h2 mt-4 max-w-[18ch]">
            Products Built for Real, Everyday Use.
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="t-lead mt-5 max-w-[38rem] text-slate">
            Three production systems across AI guidance, enterprise approvals, and public-sector workforce operations.
          </p>
        </Reveal>
      </div>

      <div className="mt-20 space-y-28 md:mt-28 md:space-y-44">
        {projects.map((project, i) => (
          <Scene key={project.id} project={project} imageLeft={i % 2 === 1} onOpenCaseStudy={onOpenCaseStudy} />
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
  const sceneRef = useRef<HTMLElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const NoteIcon = noteIcons[project.id as keyof typeof noteIcons] ?? Globe

  // Gentle scroll parallax on the floating product visual.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const scene = sceneRef.current
      const visual = visualRef.current
      if (!scene || !visual) return
      const r = scene.getBoundingClientRect()
      const offset = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight
      const y = Math.max(-1, Math.min(1, offset)) * 48
      visual.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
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
    <article id={project.id} ref={sceneRef} className="relative">
      {/* giant background index */}
      <span
        aria-hidden
        className={`pointer-events-none absolute -top-14 select-none text-[clamp(9rem,20vw,19rem)] font-bold leading-none tracking-[-0.07em] text-navy/[0.035] md:-top-24 ${
          imageLeft ? 'right-[3%]' : 'left-[3%]'
        }`}
      >
        {project.index}
      </span>

      <div className="shell relative grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* 7 columns of content */}
        <div className={`relative z-10 lg:col-span-7 ${imageLeft ? 'lg:order-2 lg:pl-12' : 'lg:pr-10'}`}>
          <Reveal>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] font-bold uppercase tracking-[0.09em] tabular-nums">
              <span className="text-navy">{project.index}</span>
              <span aria-hidden className="h-px w-8 bg-bronze/60" />
              <span className="text-bronze">{project.period}</span>
            </p>
          </Reveal>

          <Reveal delay={70}>
            <h3 className="mt-5 text-[clamp(2.6rem,4.8vw,4.25rem)] font-bold leading-[0.98] tracking-[-0.045em] text-navy">
              {project.name}
            </h3>
            <p className="mt-3 text-[1.0625rem] font-medium text-navy/65">{project.fullName}</p>
          </Reveal>

          <Reveal delay={140}>
            <p className="mt-7 max-w-[34rem] text-[1.1875rem] font-medium leading-[1.55] text-navy/90">
              {project.statement}
            </p>
          </Reveal>

          <Reveal delay={210}>
            <dl className="mt-8 grid max-w-[34rem] gap-6 sm:grid-cols-2">
              <div>
                <dt className="text-[0.8125rem] font-medium text-muted">Role</dt>
                <dd className="mt-1 text-[0.9375rem] font-bold leading-snug text-navy">{project.role}</dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] font-medium text-muted">Built With</dt>
                <dd className="mt-1 text-[0.9375rem] font-bold leading-snug text-navy">{project.stack}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={280}>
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

        {/* 5 columns of floating product visual, bleeding off the page edge */}
        <div className={`relative lg:col-span-5 ${imageLeft ? 'lg:order-1' : ''}`}>
          <Reveal>
            <div ref={visualRef} className="relative will-change-transform">
              <img
                src={project.floatImage}
                alt={project.imageAlt}
                loading="lazy"
                className={`block w-[118%] max-w-none sm:w-full lg:w-[175%] ${
                  imageLeft ? '-ml-[9%] sm:ml-0 lg:-ml-[75%]' : '-ml-[9%] sm:ml-0'
                }`}
              />
              <p
                className={`float-a absolute bottom-[6%] inline-flex items-center gap-2.5 rounded-full bg-white/85 px-4 py-2.5 text-[0.8125rem] font-medium text-navy shadow-[0_16px_36px_-16px_rgb(22_34_56/0.4)] backdrop-blur-md ${
                  imageLeft ? 'right-2 lg:right-6' : 'left-2 lg:left-4'
                }`}
              >
                <NoteIcon size={15} strokeWidth={1.85} aria-hidden className="text-accent" />
                {project.note}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
