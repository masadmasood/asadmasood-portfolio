import Image from 'next/image'
import { Globe, ShieldCheck, Workflow, type LucideIcon } from 'lucide-react'
import type { Project, ProjectNoteIcon } from '@/types/content'
import { mailto } from '@/data/site'
import { routes } from '@/lib/routes'
import { cn } from '@/lib/cn'
import ButtonLink from '@/components/ui/button-link'
import Reveal from '@/components/ui/reveal'
import SplitText from '@/components/ui/split-text'

const NOTE_ICONS: Record<ProjectNoteIcon, LucideIcon> = { globe: Globe, workflow: Workflow, shield: ShieldCheck }

type Props = { project: Project; imageLeft: boolean }

/** One project: copy and details on seven columns, the product mockup bleeding off the edge. */
export default function ProjectScene({ project, imageLeft }: Props) {
  const NoteIcon = NOTE_ICONS[project.note.icon]
  const builtFor = project.isOwnProduct ? 'My own product' : `Built for ${project.client}`

  return (
    <div className="shell relative grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
      <div className={cn('relative isolate z-10 lg:col-span-7', imageLeft ? 'lg:order-2 lg:pl-6' : 'lg:pr-2')}>
        {/* oversized index behind the copy */}
        <span
          aria-hidden
          className={cn(
            'pointer-events-none absolute -top-[0.62em] left-0 -z-10 select-none text-[clamp(6.5rem,11vw,10.5rem)] font-bold leading-none tracking-[-0.07em] text-navy/[0.05] tabular-nums',
            imageLeft && 'lg:left-6',
          )}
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
            <ButtonLink href={routes.project(project.slug)}>View Case Study</ButtonLink>
            {project.liveUrl ? (
              <ButtonLink href={project.liveUrl} variant="outline" external>
                Visit Live Site
              </ButtonLink>
            ) : (
              <ButtonLink href={mailto.project} variant="outline">
                Start a Similar Project
              </ButtonLink>
            )}
          </div>
        </Reveal>
      </div>

      {/* floating product visual bleeding off the page edge */}
      <div className={cn('relative lg:col-span-5', imageLeft && 'lg:order-1')}>
        <Reveal
          variant="soft"
          delay={100}
          className={cn('w-[112%] max-w-none -ml-[6%] sm:ml-0 sm:w-full lg:w-[165%]', imageLeft && 'lg:-ml-[65%]')}
        >
          <div className="relative">
            <Image
              src={project.mockup.src}
              alt={project.mockup.alt}
              width={project.mockup.width}
              height={project.mockup.height}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="block h-auto w-full"
            />
            <p
              className={cn(
                'float-a absolute bottom-[4%] inline-flex items-center gap-2.5 rounded-full bg-white/90 px-4 py-2.5 text-[0.8125rem] font-medium text-navy shadow-[0_16px_36px_-16px_rgb(22_34_56/0.4)] backdrop-blur-md',
                imageLeft ? 'right-2 lg:right-4' : 'left-2 lg:left-4',
              )}
            >
              <NoteIcon size={15} strokeWidth={1.85} aria-hidden className="text-accent" />
              {project.note.text}
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  )
}
