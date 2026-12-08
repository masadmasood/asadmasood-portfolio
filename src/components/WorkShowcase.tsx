import { useEffect, useRef } from 'react'
import { ArrowUpRight, Globe, ShieldCheck, Workflow } from 'lucide-react'
import { projects, type Project } from '@/data'
import Reveal from './Reveal'
import RollLabel from './RollLabel'

// Stage colour matches each mockup's backdrop so the visual becomes the background itself.
const stages: Record<string, { bg: string; content: 'left' | 'right'; icon: typeof Globe }> = {
  vccs: { bg: '#eeebe5', content: 'left', icon: Globe },
  timesheet: { bg: '#eae6de', content: 'right', icon: Workflow },
  'worker-connect': { bg: '#e9e6db', content: 'left', icon: ShieldCheck },
}

type Props = { onOpenCaseStudy: (slug: string) => void }

export default function WorkShowcase({ onOpenCaseStudy }: Props) {
  const panelRefs = useRef<(HTMLElement | null)[]>([])

  // As the next stage slides over, gently scale and dim the one beneath it.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let raf = 0
    const update = () => {
      raf = 0
      const panels = panelRefs.current
      panels.forEach((panel, i) => {
        const stage = panel?.firstElementChild as HTMLElement | null
        if (!panel || !stage) return
        const next = panels[i + 1]
        if (!mq.matches || reduce.matches || !next) {
          stage.style.transform = ''
          stage.style.filter = ''
          return
        }
        const r = panel.getBoundingClientRect()
        const n = next.getBoundingClientRect()
        const p = Math.min(1, Math.max(0, 1 - (n.top - r.top) / r.height))
        stage.style.transform = `scale(${1 - p * 0.06})`
        stage.style.filter = `brightness(${1 - p * 0.1})`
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
    <section id="work" aria-labelledby="work-title" className="bg-surface pb-24 pt-24 md:pb-32 md:pt-32">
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

      <div className="shell mt-14 md:mt-20">
        {projects.map((project, i) => (
          <article
            key={project.id}
            id={project.id}
            ref={(el) => {
              panelRefs.current[i] = el
            }}
            className="mb-6 last:mb-0 lg:sticky lg:mb-[16vh]"
            style={{ top: `calc(6rem + ${i * 1.25}rem)`, zIndex: i + 1 }}
          >
            <Stage project={project} onOpenCaseStudy={onOpenCaseStudy} />
          </article>
        ))}
      </div>
    </section>
  )
}

function Stage({ project, onOpenCaseStudy }: { project: Project; onOpenCaseStudy: (slug: string) => void }) {
  const { bg, content, icon: Icon } = stages[project.id]
  const contentLeft = content === 'left'
  const scrim = `linear-gradient(to ${contentLeft ? 'right' : 'left'}, ${bg} 0%, ${bg} 30%, color-mix(in srgb, ${bg} 80%, transparent) 44%, transparent 58%)`

  return (
    <div
      className="group/stage relative origin-top overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-48px_rgb(22_34_56/0.45)] will-change-transform lg:h-[min(76vh,44rem)] lg:rounded-[2.5rem]"
      style={{ background: bg }}
    >
      {/* Desktop: mockup as the stage background */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className={`absolute inset-y-0 h-full w-[72%] object-contain transition-transform duration-[1400ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/stage:scale-[1.035] ${
            contentLeft ? 'right-0 origin-right object-right' : 'left-0 origin-left object-left'
          }`}
        />
        <div className="absolute inset-0" style={{ background: scrim }} />
        <p
          className={`absolute bottom-8 inline-flex items-center gap-2.5 rounded-full bg-white/75 px-4 py-2.5 text-[0.8125rem] font-medium text-navy shadow-[0_12px_30px_-16px_rgb(22_34_56/0.35)] backdrop-blur-md transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/stage:-translate-y-1 ${
            contentLeft ? 'right-8' : 'left-8'
          }`}
        >
          <Icon size={15} strokeWidth={1.85} aria-hidden className="text-accent" />
          {project.note}
        </p>
      </div>

      <div className="relative z-10 grid h-full p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14">
        <div className={`lg:col-span-6 ${contentLeft ? '' : 'lg:col-start-7'}`}>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] font-bold uppercase tracking-[0.09em] text-bronze tabular-nums">
            <span>{project.index}</span>
            <span aria-hidden className="h-px w-6 bg-current opacity-60" />
            <span>{project.period}</span>
          </p>

          <h3 className="mt-4 text-[clamp(2.25rem,4vw,3.6rem)] font-bold leading-[1.02] tracking-[-0.04em] text-navy">
            {project.name}
          </h3>
          <p className="mt-2 font-medium text-navy/70">
            {project.fullName} · {project.role}
          </p>

          <p className="mt-6 max-w-[30rem] text-[1.125rem] font-medium leading-[1.5] text-navy/90">
            {project.statement}
          </p>

          <ul className="mt-6 max-w-[31rem] space-y-2.5">
            {project.highlights.slice(0, 2).map((item) => (
              <li key={item} className="flex items-start gap-3 t-small text-slate">
                <span aria-hidden className="mt-[0.6rem] h-px w-4 shrink-0 bg-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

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
              <a href="#contact" className="btn-outline group">
                <RollLabel>Start a Similar Project</RollLabel>
                <ArrowUpRight size={16} strokeWidth={1.85} aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Mobile & tablet: mockup bleeds below the copy inside the stage */}
      <div className="relative -mx-4 -mt-2 lg:hidden">
        <img src={project.image} alt="" aria-hidden loading="lazy" className="block w-full" />
      </div>
    </div>
  )
}
