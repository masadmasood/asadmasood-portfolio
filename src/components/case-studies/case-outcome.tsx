import Image from 'next/image'
import { MoveRight } from 'lucide-react'
import type { Project } from '@/types/content'
import { routes } from '@/lib/routes'
import { cn } from '@/lib/cn'
import ButtonLink from '@/components/ui/button-link'
import { mailto } from '@/data/site'
import Reveal from '@/components/ui/reveal'

/** Closing notes and an inline preview of the next project. */
export default function CaseOutcome({ project, next }: { project: Project; next: Project }) {
  const { result, outcome, reflection } = project.caseStudy
  const { heroImage, palette } = next.identity
  const light = palette.tone === 'light'
  return (
    <>
      <section aria-labelledby="outcome-title" id="outcome" data-chapter="Outcome" className="cs-chapter cs-section bg-surface">
        <div className="wrapper grid gap-9 md:grid-cols-[1.25fr_1fr] md:gap-16 lg:gap-28">
          <div>
            <p className="cs-eyebrow cs-chapter-eyebrow">Outcome</p>
            <h2 id="outcome-title" className="section-title mt-5 max-w-[21ch]">
              {result}
            </h2>
            <p className="cs-copy mt-5">{outcome}</p>
          </div>
          <Reveal className="self-center border-t border-line pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-10">
            <h3 className="card-title">What I took away</h3>
            <p className="mt-3 text-base leading-relaxed text-slate">{reflection}</p>
            <ButtonLink className="mt-6" variant="outline" href={mailto.project}>
              Start a Similar Project
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <nav aria-label="Next case study">
        <a
          href={routes.project(next.slug)}
          className={cn(
            'cs-cover group relative isolate block overflow-hidden',
            light ? 'bg-stone text-navy' : 'bg-navy text-white [--shade:8_18_36]',
          )}
        >
          <Image
            src={heroImage.src}
            alt=""
            fill
            sizes="100vw"
            className={cn(
              'absolute -z-20 object-cover transition-transform duration-700 ease-out group-hover:scale-105',
              light && '-scale-x-100 group-hover:-scale-x-105',
            )}
          />
          <span
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-r from-[rgb(var(--shade)/0.96)] via-[rgb(var(--shade)/0.72)] to-transparent"
          />
          <span className="wrapper flex items-center justify-between gap-4 py-16 md:py-24">
            <span>
              <span className="meta-label">Next case study</span>
              <span className="mt-3 block text-[clamp(2.25rem,6.2vw,6rem)] font-bold leading-none tracking-[-0.05em]">{next.name}</span>
              <span className="mt-4 block text-base font-medium md:text-xl">{next.identity.kicker}</span>
            </span>
            <span
              className={cn(
                'grid size-14 shrink-0 place-items-center rounded-full shadow-md transition-transform duration-500 group-hover:translate-x-2 md:size-24',
                light ? 'bg-navy text-white' : 'bg-white text-navy',
              )}
            >
              <MoveRight strokeWidth={1.4} className="size-7 md:size-12" aria-hidden />
            </span>
          </span>
        </a>
      </nav>
    </>
  )
}
