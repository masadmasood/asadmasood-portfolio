import Image from 'next/image'
import Link from 'next/link'
import { Lightbulb, ListChecks, MoveRight } from 'lucide-react'
import type { Project } from '@/types/content'
import { routes } from '@/lib/routes'
import LineReveal from '@/components/ui/line-reveal'
import Reveal from '@/components/ui/reveal'

/** Closing notes and an inline preview of the next project. */
export default function CaseOutcome({ project, next }: { project: Project; next: Project }) {
  const { outcome, limitations, learnings } = project.caseStudy
  const { heroImage } = next.identity
  return (
    <>
      <section aria-labelledby="outcome-title" id="outcome" data-chapter="Outcome" className="cs-chapter bg-surface py-20 md:py-28">
        <div className="wrapper grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h2 id="outcome-title" className="cs-eyebrow cs-chapter-eyebrow">Outcome</h2>
            <LineReveal
              text={outcome}
              stagger={55}
              className="mt-5 text-[clamp(1.5rem,2.45vw,2.25rem)] font-medium leading-[1.32] tracking-[-0.025em] text-navy"
            />
          </div>
          <div className="space-y-8 lg:col-span-6">
            <Reveal>
              <h3 className="flex items-center gap-3 text-xl font-bold text-navy">
                <Lightbulb size={21} className="text-[var(--cs-accent)]" aria-hidden />What I Learned
              </h3>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-base leading-relaxed text-slate marker:text-[var(--cs-accent)]">
                {learnings.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </Reveal>
            <Reveal delay={90} className="border-t border-line pt-7">
              <h3 className="flex items-center gap-3 text-xl font-bold text-navy">
                <ListChecks size={21} className="text-[var(--cs-accent)]" aria-hidden />What I Would Improve
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slate">{limitations}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <nav aria-label="Next case study" className="border-t border-line bg-canvas">
        <Link href={routes.project(next.slug)} className="wrapper group flex items-center gap-5 py-10 text-navy md:gap-10 md:py-14">
          <span className="hidden aspect-[3/2] w-[clamp(8rem,16vw,14rem)] shrink-0 overflow-hidden rounded-xl sm:block">
            <Image
              src={heroImage.src}
              alt=""
              width={heroImage.width}
              height={heroImage.height}
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </span>
          <span>
            <span className="cs-eyebrow">Next Case Study</span>
            <span className="mt-2 block text-[clamp(1.8rem,4.5vw,4rem)] font-bold leading-tight tracking-[-0.04em]">{next.name}</span>
            <span className="mt-1 block text-base text-slate md:text-lg">{next.fullName}</span>
          </span>
          <MoveRight strokeWidth={1.2} className="ml-auto size-10 shrink-0 transition-transform duration-500 ease-out group-hover:translate-x-2 md:size-16" aria-hidden />
        </Link>
      </nav>
    </>
  )
}
