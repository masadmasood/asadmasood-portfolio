import type { ReactNode } from 'react'
import Image from 'next/image'
import { routes } from '@/lib/routes'
import { ArrowLeft, Code2, Database, GitBranch, Globe, Layers, LayoutTemplate, MapPin, Server, type LucideIcon } from 'lucide-react'
import { resume } from '@/data/resume'
import { cn } from '@/lib/cn'
import Reveal from '@/components/ui/reveal'
import ContactReveal from './contact-reveal'
import PrintButton from '@/components/ui/print-button'
import BrandIcon from '@/components/ui/icons/brand-icon'

/* ======= Resume palette: the neutral greys of the PDF, kept local to this page ======= */
const INK = 'text-[#1c1c1c]'
const SOFT = 'text-[#555]'
const BODY = 'text-[0.8125rem] leading-[1.5] text-[#2b2b2b] sheet:text-[0.75rem]'
const CARD = 'rounded-[1.4rem] bg-white px-[1.1rem] pb-[0.95rem] pt-[0.875rem]'
const PILL = 'shrink-0 rounded-full bg-[#ececec] px-2.5 py-[0.15rem] text-[0.6875rem] font-semibold text-[#1c1c1c]'
/* left column of the A4 sheet: portrait and the Contact / Education cards share this width */
const COLUMNS = 'sheet:grid-cols-[12.25rem_minmax(0,1fr)] sheet:gap-[0.875rem]'

const SKILL_ICONS: Record<string, LucideIcon> = {
  languages: Code2,
  frontend: LayoutTemplate,
  state: Layers,
  backend: Server,
  databases: Database,
  devops: GitBranch,
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <div>
      <h2 className={cn('text-[0.9375rem] font-semibold leading-tight', INK)}>{children}</h2>
      <span aria-hidden className="mt-[0.4rem] block h-[2.5px] w-[1.5rem] rounded-full bg-[#1c1c1c]" />
    </div>
  )
}

/**
 * Web resume in the style of the PDF. From tablet width up it is laid out as an A4 sheet
 * (794 × 1123 px, scaled to the screen in globals.css) and prints as exactly one A4 page.
 */
export default function Resume() {
  const { headings } = resume

  return (
    <main className="resume-page text-[#1c1c1c] min-h-svh bg-[#efefef] py-6 font-[family-name:var(--font-poppins)]">
      <div className="resume-frame mx-auto w-full px-4 sheet:w-[794px] sheet:px-0">
        <div className="resume-toolbar mb-5 flex items-center justify-between sheet:mb-0 sheet:px-6">
          <a
            href={routes.section('about')}
            className="group inline-flex items-center gap-2 rounded-full border border-[#1c1c1c]/40 px-4 py-2 text-[0.75rem] font-semibold text-[#1c1c1c] transition-colors hover:border-black hover:bg-white"
          >
            <ArrowLeft size={14} aria-hidden className="transition-transform group-hover:-translate-x-0.5" />
            {headings.back}
          </a>
          <PrintButton label={headings.print} />
        </div>

        <article className="resume-sheet sheet:min-h-[1123px] sheet:px-6 sheet:py-[1.375rem]">
          {/* header: portrait beside name, title, links and the About Me summary */}
          <div className={cn('grid gap-5', COLUMNS)}>
            <Reveal variant="soft">
              <Image
                src={resume.portrait.src}
                alt={resume.portrait.alt}
                width={resume.portrait.width}
                height={resume.portrait.height}
                preload
                className="aspect-[245/238] w-full max-w-[15rem] rounded-[1.5rem] bg-black object-cover sheet:max-w-none"
              />
            </Reveal>
            <Reveal delay={80}>
              <h1 className={cn('text-[clamp(1.75rem,4.4vw,2rem)] font-bold uppercase leading-[1.1] tracking-[0.01em]', INK)}>
                {resume.name}
              </h1>
              <p className={cn('mt-1 text-[0.9375rem] font-medium uppercase tracking-[0.08em]', SOFT)}>{resume.title}</p>
              <ul className={cn('mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-[0.6875rem]', INK)}>
                {resume.links.map((link) => (
                  <li key={link.kind}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-[0.3rem] underline-offset-4 transition-colors duration-200 hover:text-black hover:underline"
                    >
                      {link.kind === 'website' ? <Globe size={14} aria-hidden /> : <BrandIcon name={link.kind} size={14} />}
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-3.5">
                <Heading>{headings.about}</Heading>
                <p className={cn('mt-2', BODY)}>{resume.about}</p>
              </div>
            </Reveal>
          </div>

          {/* body: on phones the left column dissolves so Experience can follow Contact */}
          <div className={cn('mt-[0.875rem] grid gap-[0.875rem]', COLUMNS)}>
            <div className="contents sheet:flex sheet:flex-col sheet:gap-[0.875rem]">
              <Reveal className={cn(CARD, 'order-1')}>
                <Heading>{headings.contact}</Heading>
                <ul className="mt-3.5 space-y-2.5">
                  <ContactReveal kind="phone" masked={resume.contact.phone} />
                  <ContactReveal kind="email" masked={resume.contact.email} />
                  <li className="flex items-center gap-1.5 text-[0.6875rem] leading-snug">
                    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#ececec] text-[#444]">
                      <MapPin size={12} aria-hidden />
                    </span>
                    {resume.contact.location}
                  </li>
                </ul>
              </Reveal>

              {/* grows to the height of Experience; the entries share the extra room evenly */}
              <Reveal delay={60} className={cn(CARD, 'order-3 sheet:flex sheet:flex-1 sheet:flex-col')}>
                <Heading>{headings.education}</Heading>
                <ol className="mt-3.5 flex flex-1 flex-col gap-4 sheet:gap-3">
                  {resume.education.map((item, index) => {
                    const last = index === resume.education.length - 1
                    return (
                      <li key={item.degree} className={cn('relative pl-[1.25rem]', !last && 'sheet:flex-1')}>
                        <span aria-hidden className="absolute left-0 top-[0.38rem] size-[0.5rem] rounded-full bg-[#1c1c1c]" />
                        {!last && (
                          <span
                            aria-hidden
                            className="absolute -bottom-4 left-[0.22rem] top-[1.15rem] border-l border-dashed border-[#c6c6c6] sheet:-bottom-3"
                          />
                        )}
                        <p className={cn('text-[0.75rem] font-semibold leading-snug', INK)}>{item.degree}</p>
                        <p className={cn('mt-0.5 text-[0.6875rem] leading-snug', SOFT)}>{item.school}</p>
                        <span className={cn(PILL, 'mt-1.5 inline-block')}>{item.period}</span>
                      </li>
                    )
                  })}
                </ol>
              </Reveal>
            </div>

            <Reveal delay={80} className={cn(CARD, 'order-2 flex flex-col px-[1.25rem] sheet:order-none')}>
              <Heading>{headings.experience}</Heading>
              <ol className="mt-3.5 flex flex-1 flex-col gap-3.5">
                {resume.experience.map((job, index) => (
                  <li key={job.period} className="relative pl-[1.5rem] sheet:not-last:flex-auto">
                    <span aria-hidden className="absolute left-0 top-[0.32rem] size-[0.5625rem] rounded-full bg-[#1c1c1c]" />
                    {index < resume.experience.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute -bottom-3.5 left-[0.25rem] top-[1.25rem] border-l border-dashed border-[#c6c6c6]"
                      />
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <h3 className={cn('text-[0.8125rem] font-semibold', INK)}>{job.role}</h3>
                      <span className={PILL}>{job.period}</span>
                    </div>
                    <p className={cn('mt-0.5 text-[0.75rem]', SOFT)}>
                      {job.org} · {job.place}
                    </p>
                    <ul className={cn('mt-1.5 list-disc space-y-1 pl-[1.05rem] marker:text-[#1c1c1c]', BODY)}>
                      {job.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <Reveal className={cn(CARD, 'mt-[0.875rem] px-5')}>
            <Heading>{headings.skills}</Heading>
            <dl className="mt-3 grid gap-x-5 gap-y-3 sheet:grid-cols-3">
              {resume.skills.map((group) => {
                const Icon = SKILL_ICONS[group.kind] ?? Code2
                return (
                  <div key={group.kind} className="border-t border-black/10 pt-2">
                    <dt className={cn('flex items-center gap-1.5 text-sm font-semibold leading-tight sheet:text-[0.75rem]', INK)}>
                      <Icon size={14} strokeWidth={1.8} aria-hidden />
                      {group.label}
                    </dt>
                    <dd className="mt-1 text-[0.8125rem] leading-[1.45] text-[#444] sheet:text-[0.6875rem]">{group.items.join(', ')}</dd>
                  </div>
                )
              })}
            </dl>
          </Reveal>
        </article>
      </div>
    </main>
  )
}
