import type { ReactNode } from 'react'
import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { education, experience } from '@/data/career'
import { projects } from '@/data/projects'
import { resume } from '@/data/resume'
import { contact, site } from '@/data/site'
import { routes } from '@/lib/routes'
import ArrowRoll from '@/components/ui/arrow-roll'
import Reveal from '@/components/ui/reveal'
import GitHubIcon from '@/components/ui/icons/github-icon'
import LinkedInIcon from '@/components/ui/icons/linkedin-icon'

const LINK = 'inline-flex items-center gap-2 text-navy/80 transition-colors duration-200 hover:text-navy'

function Heading({ children }: { children: ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-detail">
      <span aria-hidden className="h-px w-6 bg-detail/60" />
      {children}
    </h2>
  )
}

/** Web resume: a single printed-sheet style page built from the same data as the portfolio. */
export default function Resume() {
  const { labels } = resume

  return (
    <div className="glass-clear bg-canvas pb-24 pt-28 md:pb-32 md:pt-36">
      <div className="shell">
        <div className="mx-auto max-w-[70rem]">
          <Link
            href={routes.home}
            className="group -my-2 inline-flex items-center gap-2 py-2 text-sm font-medium text-muted transition-colors duration-150 hover:text-navy"
          >
            <ArrowRoll direction="left" size={16} strokeWidth={1.85} />
            <span>{labels.back}</span>
          </Link>

          <Reveal variant="soft" className="mt-8">
            <article className="glass-panel overflow-hidden rounded-[2rem] bg-surface shadow-[0_0_0_1px_rgb(22_34_56/0.06),0_40px_90px_-50px_rgb(22_34_56/0.4)]">
              <header className="border-b border-line px-6 pb-9 pt-10 sm:px-10 md:px-14 md:pb-11 md:pt-14">
                <p className="t-eyebrow">{resume.eyebrow}</p>
                <h1 className="mt-4 text-[clamp(2.5rem,5vw,4rem)] font-bold leading-[1.02] tracking-[-0.04em] text-navy">{site.name}</h1>
                <p className="mt-3 text-lg font-medium text-slate">
                  {site.title} · {site.currentEmployer}
                </p>
                <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[0.9375rem]">
                  <li>
                    <a href={`mailto:${contact.email}`} className={LINK}>
                      <Mail size={16} strokeWidth={1.8} aria-hidden className="text-detail" />
                      {contact.email}
                    </a>
                  </li>
                  <li>
                    <a href={contact.phoneHref} className={LINK}>
                      <Phone size={16} strokeWidth={1.8} aria-hidden className="text-detail" />
                      {contact.phone}
                    </a>
                  </li>
                  <li>
                    <a href={contact.linkedin} target="_blank" rel="noreferrer" className={LINK}>
                      <LinkedInIcon size={15} className="text-detail" />
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href={contact.github} target="_blank" rel="noreferrer" className={LINK}>
                      <GitHubIcon size={15} className="text-detail" />
                      GitHub
                    </a>
                  </li>
                  <li className="inline-flex items-center gap-2 text-navy/80">
                    <MapPin size={16} strokeWidth={1.8} aria-hidden className="text-detail" />
                    {site.location.city}, {site.location.country}
                  </li>
                </ul>
              </header>

              <div className="grid md:grid-cols-[minmax(0,1fr)_19rem]">
                <div className="space-y-12 px-6 py-10 sm:px-10 md:px-14 md:py-12">
                  <section aria-label={labels.summary}>
                    <Heading>{labels.summary}</Heading>
                    <p className="t-lead mt-5 text-ink">{resume.summary}</p>
                  </section>

                  <section aria-label={labels.experience}>
                    <Heading>{labels.experience}</Heading>
                    <ol className="mt-6 space-y-8">
                      {experience.map((item) => (
                        <li key={item.org} className="relative border-l border-line pl-6">
                          <span
                            aria-hidden
                            className="absolute -left-[5px] top-2 size-[9px] rounded-full border-2 border-surface bg-navy"
                          />
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <h3 className="text-lg font-bold tracking-[-0.02em] text-navy">{item.role}</h3>
                            <p className="text-sm font-medium tabular-nums text-muted">{item.period}</p>
                          </div>
                          <p className="mt-1 text-[0.9375rem] font-medium text-slate">
                            {item.org} · {item.place}
                          </p>
                          <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/85">{item.body}</p>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section aria-label={labels.projects}>
                    <Heading>{labels.projects}</Heading>
                    <ul className="mt-6 space-y-5">
                      {projects.map((project) => (
                        <li
                          key={project.slug}
                          className="rounded-[1.25rem] bg-canvas p-5 shadow-[inset_0_0_0_1px_rgb(22_34_56/0.06)] md:p-6"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                            <h3 className="text-lg font-bold tracking-[-0.02em] text-navy">
                              {project.name} <span className="font-medium text-slate">— {project.fullName}</span>
                            </h3>
                            <p className="text-sm font-medium tabular-nums text-muted">{project.period}</p>
                          </div>
                          <p className="mt-1 text-[0.9375rem] font-medium text-slate">{project.role}</p>
                          <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/85">{project.statement}</p>
                          <p className="mt-3 text-[0.8125rem] text-muted">{project.stack}</p>
                          <Link
                            href={routes.project(project.slug)}
                            className="group -mb-2 mt-2 inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-navy"
                          >
                            {labels.caseStudy}
                            <ArrowRoll size={14} />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>

                <aside className="space-y-11 border-t border-line bg-stone/50 px-6 py-10 sm:px-10 md:border-l md:border-t-0 md:px-9 md:py-12">
                  <section aria-label={labels.education}>
                    <Heading>{labels.education}</Heading>
                    <ul className="mt-6 space-y-6">
                      {education.map((item) => (
                        <li key={item.degree}>
                          <h3 className="font-bold leading-snug tracking-[-0.01em] text-navy">{item.degree}</h3>
                          <p className="mt-1 text-sm text-slate">{item.school}</p>
                          <p className="mt-1.5 text-[0.8125rem] font-medium text-detail">{item.period}</p>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section aria-label={labels.skills}>
                    <Heading>{labels.skills}</Heading>
                    <div className="mt-6 space-y-5">
                      {resume.skills.map((skill) => (
                        <div key={skill.group}>
                          <h3 className="text-sm font-bold text-navy">{skill.group}</h3>
                          <ul className="mt-2.5 flex flex-wrap gap-1.5">
                            {skill.items.map((item) => (
                              <li
                                key={item}
                                className="rounded-full bg-surface px-3 py-1 text-[0.8125rem] font-medium text-ink/85 shadow-[inset_0_0_0_1px_rgb(22_34_56/0.08)]"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section aria-label={labels.contact}>
                    <Heading>{labels.contact}</Heading>
                    <p className="mt-5 text-sm leading-relaxed text-slate">{site.availability}.</p>
                    <Link href={routes.section('contact')} className="btn-primary group mt-5 w-full justify-center">
                      Let&apos;s Connect
                      <ArrowRoll size={16} />
                    </Link>
                  </section>
                </aside>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </div>
  )
}
