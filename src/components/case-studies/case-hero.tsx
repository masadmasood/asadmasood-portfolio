import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { Project } from '@/types/content'
import { routes } from '@/lib/routes'
import { cn } from '@/lib/cn'
import ArrowRoll from '@/components/ui/arrow-roll'
import SplitText from '@/components/ui/split-text'

export default function CaseHero({ project }: { project: Project }) {
  const { identity, name, role, client, period, index, liveUrl, caseStudy } = project
  const light = identity.palette.tone === 'light'
  const civic = identity.story.mode === 'migration'
  const meta = [
    ['Role', role],
    [project.isOwnProduct ? 'Ownership' : 'Client', client],
    ['Timeline', period],
  ]
  return (
    <section
      id="introduction"
      data-chapter="Introduction"
      aria-label={project.fullName}
      className={cn(
        'cs-cover cs-chapter relative isolate overflow-hidden',
        light ? 'bg-surface text-navy' : 'cs-hero-dark bg-[var(--cs-deep)] text-white',
      )}
    >
      <Image
        src={identity.heroImage.src}
        alt=""
        fill
        preload
        sizes="100vw"
        className={cn(
          'cs-hero-image -z-20 object-cover',
          light && '-scale-x-100 object-[22%_center] sm:object-[34%_center]',
          civic && 'object-[70%_center]',
        )}
      />
      <div className="cs-cover-shade absolute inset-0 -z-10" aria-hidden />
      <div className="wrapper pt-26 pb-7 md:pt-32 md:pb-9">
        <Link
          href={routes.section('work')}
          prefetch={false}
          className="group inline-flex items-center gap-2 py-2 text-sm font-semibold opacity-85 transition-opacity hover:opacity-100"
        >
          <ArrowRoll direction="left" size={16} /> Selected work
        </Link>
        <div className="my-[clamp(3.5rem,6vw,6rem)]">
          <p
            className={cn(
              'rise flex items-center gap-2 text-[0.625rem] font-bold tracking-[0.105em] sm:gap-3 sm:tracking-[0.15em] uppercase sm:text-xs',
              light ? 'text-[var(--cs-accent)]' : 'text-white/90',
            )}
          >
            <span className="shrink-0">Case study {index}</span> <span className="h-px w-4 shrink-0 bg-current opacity-60 sm:w-8" />{' '}
            {identity.kicker}
          </p>
          <SplitText
            as="h1"
            text={name}
            onMount
            delay={80}
            className={cn(
              'mt-5 font-bold leading-[1.02] tracking-[-0.055em]',
              civic ? 'text-[clamp(3rem,7.6vw,7.25rem)]' : 'text-[clamp(3.6rem,9vw,8.5rem)]',
            )}
          />
          <p className="rise mt-5 max-w-[36rem] sm:max-lg:max-w-[60%] text-[clamp(1.125rem,1.6vw,1.45rem)] leading-[1.48] font-medium text-pretty [animation-delay:200ms]">
            {caseStudy.deck}
          </p>
        </div>
        <div
          className={cn(
            'rise flex flex-wrap items-center justify-between gap-6 border-t pt-6 [animation-delay:300ms]',
            light ? 'border-navy/25' : 'border-white/30',
          )}
        >
          <dl className="grid w-full grid-cols-[1fr_auto] gap-x-4 gap-y-5 sm:flex sm:w-auto sm:gap-[clamp(1.25rem,3vw,4rem)]">
            {meta.map(([label, value], i) => (
              <div key={label} className={i === 0 ? 'col-span-2' : ''}>
                <dt className="text-[0.6875rem] font-bold tracking-[0.14em] uppercase opacity-75">{label}</dt>
                <dd className="mt-1.5 text-sm font-semibold lg:text-base">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex items-center gap-6 ml-auto max-sm:w-full max-sm:justify-between">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold underline-offset-4 hover:underline"
              >
                Visit live site <ArrowUpRight size={17} />
              </a>
            )}
            <a
              href="#overview"
              aria-label="Read the case study"
              className="group ml-auto grid size-12 place-items-center rounded-full border border-current/50 transition-colors hover:border-current"
            >
              <ArrowDown size={21} className="transition-transform group-hover:translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
