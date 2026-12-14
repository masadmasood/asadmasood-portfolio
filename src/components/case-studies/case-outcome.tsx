import Image from 'next/image'
import Link from 'next/link'
import { MoveRight } from 'lucide-react'
import type { Project } from '@/types/content'
import { routes } from '@/lib/routes'
import ButtonLink from '@/components/ui/button-link'
import { mailto } from '@/data/site'
import Reveal from '@/components/ui/reveal'

/** Closing notes and an inline preview of the next project. */
export default function CaseOutcome({ project, next }: { project: Project; next: Project }) {
  const { result, outcome, reflection } = project.caseStudy
  const { heroImage } = next.identity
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

      <nav aria-label="Next case study" className="border-t border-line bg-canvas">
        <Link href={routes.project(next.slug)} className="wrapper group flex items-center gap-3 py-10 text-navy md:gap-10 md:py-14">
          <span className="aspect-square w-[clamp(4rem,16vw,14rem)] sm:aspect-[3/2] shrink-0 overflow-hidden rounded-xl">
            <Image
              src={heroImage.src}
              alt=""
              width={heroImage.width}
              height={heroImage.height}
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </span>
          <span>
            <span className="eyebrow-sm text-[var(--cs-accent)]">Next Case Study</span>
            <span className="mt-2 block text-[clamp(1.4rem,4.5vw,4rem)] font-bold leading-tight tracking-[-0.04em]">{next.name}</span>
            <span className="mt-1 hidden text-base text-slate sm:block md:text-lg">{next.fullName}</span>
          </span>
          <MoveRight
            strokeWidth={1.2}
            className="ml-auto size-10 shrink-0 transition-transform duration-500 ease-out group-hover:translate-x-2 md:size-16"
            aria-hidden
          />
        </Link>
      </nav>
    </>
  )
}
