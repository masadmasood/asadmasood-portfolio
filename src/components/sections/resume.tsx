import type { ReactNode } from 'react'
import Image from 'next/image'
import { Globe, Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'
import { resume } from '@/data/resume'
import { cn } from '@/lib/cn'
import Reveal from '@/components/ui/reveal'
import GitHubIcon from '@/components/ui/icons/github-icon'
import LinkedInIcon from '@/components/ui/icons/linkedin-icon'

/* ======= Resume palette: the neutral greys of the PDF, kept local to this page ======= */
const INK = 'text-[#1c1c1c]'
const SOFT = 'text-[#555]'
const BODY = 'text-[0.78125rem] leading-[1.5] text-[#2b2b2b]'
const CARD = 'rounded-[1.75rem] bg-white px-[1.3rem] pb-[1.3rem] pt-[1.15rem]'
const PILL = 'shrink-0 rounded-full bg-[#ececec] px-3 py-[0.2rem] text-[0.78125rem] font-semibold text-[#1c1c1c]'

const CONTACT_ICONS: Record<string, LucideIcon> = { phone: Phone, email: Mail, location: MapPin }

function LinkIcon({ kind }: { kind: string }) {
  if (kind === 'linkedin') return <LinkedInIcon size={15} />
  if (kind === 'github') return <GitHubIcon size={15} />
  return <Globe size={15} strokeWidth={1.8} aria-hidden />
}

function Heading({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h2 className={cn('text-[1rem] font-semibold leading-tight', INK)}>{children}</h2>
        <span aria-hidden className="mt-[0.45rem] block h-[2.5px] w-[1.6rem] rounded-full bg-[#1c1c1c]" />
      </div>
      {aside}
    </div>
  )
}

/** Web version of the PDF resume: same structure, spacing, typography and icons. */
export default function Resume() {
  const { headings } = resume

  return (
    <div className="bg-[#efefef] pb-16 pt-24 font-[family-name:var(--font-poppins)] md:pb-20 md:pt-28">
      <div className="mx-auto w-full max-w-[56.875rem] px-4 sm:px-[2.625rem]">
        {/* header: portrait beside name, title, links and the About Me summary */}
        <header className="grid gap-5 sm:grid-cols-[15.3rem_minmax(0,1fr)] sm:gap-[1.45rem]">
          <Reveal variant="soft">
            <Image
              src={resume.portrait.src}
              alt={resume.portrait.alt}
              width={resume.portrait.width}
              height={resume.portrait.height}
              priority
              className="aspect-[245/238] w-full max-w-[15.3rem] rounded-[1.9rem] bg-black object-cover"
            />
          </Reveal>
          <Reveal delay={80} className="sm:pt-0.5">
            <h1 className={cn('text-[clamp(1.75rem,4.4vw,2.25rem)] font-bold uppercase leading-[1.1] tracking-[0.01em]', INK)}>{resume.name}</h1>
            <p className={cn('mt-1.5 text-[1rem] font-medium uppercase tracking-[0.07em]', SOFT)}>{resume.title}</p>
            <ul className={cn('mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-[0.75rem]', INK)}>
              {resume.links.map((link) => (
                <li key={link.kind}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-[0.3rem] underline-offset-4 transition-colors duration-200 hover:text-black hover:underline"
                  >
                    <LinkIcon kind={link.kind} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <Heading>{headings.about}</Heading>
              <p className={cn('mt-2.5', BODY)}>{resume.about}</p>
            </div>
          </Reveal>
        </header>

        {/* body: on phones the left column dissolves so Experience can follow Contact */}
        <div className="mt-[1.05rem] grid gap-[1.05rem] sm:grid-cols-[15.3rem_minmax(0,1fr)] sm:gap-[1.45rem]">
          <div className="contents sm:flex sm:flex-col sm:gap-[1.05rem]">
            <Reveal className={cn(CARD, 'order-1')}>
              <Heading>{headings.contact}</Heading>
              <ul className="mt-4 space-y-3">
                {resume.contact.map((item) => {
                  const Icon = CONTACT_ICONS[item.kind] ?? MapPin
                  const content = (
                    <>
                      <span className="grid size-[1.65rem] shrink-0 place-items-center rounded-full bg-[#ececec] text-[#444]">
                        <Icon size={13} strokeWidth={2} aria-hidden />
                      </span>
                      {/* an email may only wrap after the @, never mid-domain */}
                      <span className="min-w-0">{item.kind === 'email' ? item.label.replace('@', '@\u200B') : item.label}</span>
                    </>
                  )
                  return (
                    <li key={item.kind} className={cn('text-[0.8125rem] leading-snug', INK)}>
                      {'href' in item ? (
                        <a href={item.href} className="flex items-center gap-2.5 transition-colors duration-200 hover:text-black hover:underline">
                          {content}
                        </a>
                      ) : (
                        <span className="flex items-center gap-2.5">{content}</span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </Reveal>

            <Reveal delay={60} className={cn(CARD, 'order-3')}>
              <Heading aside={<span className={PILL}>{resume.education.year}</span>}>{headings.education}</Heading>
              <p className={cn('mt-3.5 text-[0.8125rem] font-semibold', INK)}>{resume.education.degree}</p>
              <p className={cn('text-[0.8125rem]', SOFT)}>{resume.education.school}</p>
            </Reveal>

            <Reveal delay={120} className={cn(CARD, 'order-4 sm:flex-1')}>
              <Heading>{headings.projects}</Heading>
              <div className="mt-3.5 space-y-4">
                {resume.projects.map((project) => (
                  <div key={project.name}>
                    <p className={cn('text-[0.875rem] font-semibold', INK)}>{project.name}</p>
                    {'href' in project ? (
                      <a href={project.href} target="_blank" rel="noreferrer" className={cn('text-[0.8125rem] hover:text-black hover:underline', SOFT)}>
                        {project.meta}
                      </a>
                    ) : (
                      <p className={cn('text-[0.8125rem]', SOFT)}>{project.meta}</p>
                    )}
                    <ul className={cn('mt-1.5 list-disc pl-[1.15rem] marker:text-[#1c1c1c]', BODY)}>
                      <li>{project.summary}</li>
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={80} className={cn(CARD, 'order-2 px-[1.5rem] sm:order-none')}>
            <Heading>{headings.experience}</Heading>
            <ol className="mt-5 space-y-5">
              {resume.experience.map((job, index) => (
                <li key={job.period} className="relative pl-[1.6rem]">
                  <span aria-hidden className="absolute left-0 top-[0.36rem] size-[0.625rem] rounded-full bg-[#1c1c1c]" />
                  {index < resume.experience.length - 1 && (
                    <span aria-hidden className="absolute -bottom-5 left-[0.28rem] top-[1.35rem] border-l border-dashed border-[#c6c6c6]" />
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <h3 className={cn('text-[0.875rem] font-semibold', INK)}>{job.role}</h3>
                    <span className={PILL}>{job.period}</span>
                  </div>
                  <p className={cn('mt-0.5 text-[0.8125rem]', SOFT)}>{job.org}</p>
                  <ul className={cn('mt-2 list-disc space-y-1.5 pl-[1.15rem] marker:text-[#1c1c1c]', BODY)}>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className={cn(CARD, 'mt-[1.05rem] px-[1.6rem] sm:pb-[1.5rem]')}>
          <Heading>{headings.skills}</Heading>
          <div className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-3">
            {resume.skills.map((column, index) => (
              <div key={index} className="space-y-2">
                {column.map((skill) => (
                  <p key={skill.label} className={BODY}>
                    <strong className={cn('font-semibold', INK)}>{skill.label}:</strong> {skill.value}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  )
}
