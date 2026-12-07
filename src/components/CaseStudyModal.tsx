import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import type { Project } from '@/data'

type Props = {
  project: Project | null
  onClose: () => void
}

export default function CaseStudyModal({ project, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    const prev = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-end bg-ink/55 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative h-full w-full max-w-2xl overflow-y-auto overscroll-contain bg-canvas px-6 py-8 shadow-2xl sm:px-10 sm:py-10">
        <div className="flex items-start justify-between gap-6 border-b border-line pb-6">
          <div>
            <p className="t-eyebrow tabular-nums">
              {project.index} · {project.period}
            </p>
            <h2 id="case-study-title" className="mt-3 text-3xl font-bold tracking-[-0.032em] text-navy sm:text-4xl">
              {project.name}
            </h2>
            <p className="mt-1 font-medium text-muted">{project.fullName}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-navy/15 bg-surface text-navy transition-colors hover:border-navy"
          >
            <X size={20} strokeWidth={1.85} aria-hidden />
          </button>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl outline outline-1 -outline-offset-1 outline-black/10">
          <img src={project.image} alt={project.imageAlt} className="block w-full object-cover" />
        </div>

        <dl className="mt-8 grid gap-4 border-y border-line py-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.08em] text-muted">Role</dt>
            <dd className="mt-1 font-medium text-navy">{project.role}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-[0.08em] text-muted">Stack</dt>
            <dd className="mt-1 text-sm font-medium text-navy">{project.stack}</dd>
          </div>
        </dl>

        <div className="mt-8 space-y-7">
          <div>
            <h3 className="text-lg font-bold tracking-[-0.02em] text-navy">The Problem</h3>
            <p className="mt-2">{project.caseStudy.problem}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-[-0.02em] text-navy">Approach &amp; Architecture</h3>
            <p className="mt-2">{project.caseStudy.solution}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-[-0.02em] text-navy">Outcome</h3>
            <p className="mt-2">{project.caseStudy.outcome}</p>
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-[-0.02em] text-navy">Key Learnings</h3>
            <ul className="mt-3 space-y-2">
              {project.caseStudy.learnings.map((l) => (
                <li key={l} className="flex items-start gap-2.5 t-small text-slate">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
              <span>Visit Live Site</span>
              <ArrowUpRight size={17} strokeWidth={2} aria-hidden />
            </a>
          )}
          <a href="#contact" onClick={onClose} className="btn-outline">
            <span>Discuss a Project</span>
            <ArrowUpRight size={16} strokeWidth={1.85} aria-hidden />
          </a>
        </div>
      </div>
    </div>
  )
}
