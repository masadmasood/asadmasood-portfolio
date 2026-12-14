import PrintButton from '@/components/ui/print-button'
import Image from 'next/image'
import Link from 'next/link'
import { BriefcaseBusiness, CodeXml, ContactRound, Globe, GraduationCap, MapPin, type LucideIcon } from 'lucide-react'
import { resume } from '@/data/resume'
import { cn } from '@/lib/cn'
import { routes } from '@/lib/routes'
import ArrowRoll from '@/components/ui/arrow-roll'
import BrandIcon from '@/components/ui/icons/brand-icon'
import Reveal from '@/components/ui/reveal'
import RollLabel from '@/components/ui/roll-label'
import ContactReveal from './contact-reveal'

const PANEL = 'min-w-0 rounded-3xl p-5 sm:p-6'
const TINTED_PANEL = cn(PANEL, 'bg-primary/9')

function SectionTitle({ id, label, icon: Icon }: { id: string; label: string; icon: LucideIcon }) {
  return (
    <h2 id={id} className="card-title flex items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-stone text-accent">
        <Icon size={17} strokeWidth={1.75} aria-hidden />
      </span>
      {label}
    </h2>
  )
}

export default function Resume() {
  const { headings } = resume

  return (
    <main className="resume-page min-h-svh bg-canvas py-7 sm:py-10">
      <div className="wrapper max-w-[76rem]">
        <div className="flex items-center justify-between print:hidden">
          <Link href={routes.section('about')} prefetch={false} className="btn-outline group hover:border-navy hover:bg-transparent hover:text-navy">
          <ArrowRoll direction="left" size={16} strokeWidth={1.85} />
          <RollLabel>Back</RollLabel>
          </Link>
          <PrintButton label="Print" />
        </div>

        <div className="mt-6 grid items-start gap-5 md:grid-cols-[16rem_minmax(0,1fr)] md:grid-rows-[auto_1fr] lg:mt-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-x-8">
          <Reveal className="min-w-0 md:col-start-2 md:row-start-1 lg:pt-2">
            <p className="eyebrow">{resume.title}</p>
            <h1 className="section-title mt-3">{resume.name}</h1>
            <ul className="mt-2 flex items-center gap-2 sm:gap-5">
              {resume.links.map((link) => (
                <li key={link.kind}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${link.label} (${link.platform})`}
                    className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-sm text-xs font-medium text-navy underline-offset-4 hover:text-accent hover:underline sm:gap-2 sm:text-sm"
                  >
                    {link.kind === 'website' ? <Globe size={14} aria-hidden /> : <BrandIcon name={link.kind} size={14} />}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <section aria-labelledby="resume-about" className="mt-3">
              <h2 id="resume-about" className="card-title">
                {headings.about}
              </h2>
              <div className="mt-2 max-w-[65ch] space-y-2.5 text-base leading-relaxed text-slate">
                {resume.about.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          </Reveal>

          <aside className="min-w-0 space-y-4 md:col-start-1 md:row-span-2 md:row-start-1">
            <Reveal>
              <Image
                src={resume.portrait.src}
                alt={resume.portrait.alt}
                width={resume.portrait.width}
                height={resume.portrait.height}
                preload
                className="size-32 rounded-3xl bg-stone object-cover sm:size-40 md:aspect-square md:h-auto md:w-full"
              />
            </Reveal>
            <Reveal>
              <section aria-labelledby="resume-contact" className={TINTED_PANEL}>
                <SectionTitle id="resume-contact" label={headings.contact} icon={ContactRound} />
                <ul className="mt-3">
                  <ContactReveal kind="phone" masked={resume.contact.phone} />
                  <ContactReveal kind="email" masked={resume.contact.email} />
                  <li className="flex min-h-12 items-center gap-2.5 py-1.5">
                    <MapPin size={32} strokeWidth={1.5} className="shrink-0 text-accent" aria-hidden />
                    <div className="min-w-0">
                      <span className="block text-xs font-bold text-muted">Location</span>
                      <span className="block text-sm leading-snug text-navy">{resume.contact.location}</span>
                    </div>
                  </li>
                </ul>
              </section>
            </Reveal>

            <Reveal>
              <section aria-labelledby="resume-education" className={cn(PANEL, 'bg-surface')}>
                <SectionTitle id="resume-education" label={headings.education} icon={GraduationCap} />
                <ol className="mt-4 space-y-4">
                  {resume.education.map((entry) => (
                    <li key={entry.degree}>
                      <h3 className="text-base font-bold leading-snug text-navy">{entry.degree}</h3>
                      <p className="mt-1 text-sm leading-snug text-slate">{entry.school}</p>
                      <p className="mt-2 text-xs font-bold text-muted">
                        {entry.period}
                        {entry.status === 'In Progress' && <span className="block text-accent">{entry.status}</span>}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            </Reveal>
          </aside>

          <Reveal className="min-w-0 md:col-start-2 md:row-start-2" delay={60}>
            <section aria-labelledby="resume-experience" className={TINTED_PANEL}>
              <SectionTitle id="resume-experience" label={headings.experience} icon={BriefcaseBusiness} />
              <ol className="mt-3 divide-y divide-navy/12">
                {resume.experience.map((job) => (
                  <li key={job.org} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-lg font-bold leading-snug tracking-[-0.02em] text-navy">{job.role}</h3>
                      <span className="text-xs font-bold text-muted tabular-nums">{job.period}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium leading-snug text-navy">
                      {job.org} · {job.place}
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-sm leading-relaxed text-slate marker:text-muted">
                      {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>
        </div>

        <Reveal className="mt-5 lg:mt-6">
          <section aria-labelledby="resume-skills" className={cn(PANEL, 'bg-surface')}>
            <SectionTitle id="resume-skills" label={headings.skills} icon={CodeXml} />
            <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3">
              {resume.skills.map((skill) => (
                <div key={skill.label} className="min-w-0">
                  <dt className="text-sm font-bold text-muted">{skill.label}</dt>
                  <dd className="mt-1.5">
                    <ul className="flex flex-wrap gap-x-2 gap-y-1">
                      {skill.items.map((item) => (
                        <li key={item} className="before:mr-1 before:text-accent before:content-['·'] text-[0.8125rem] font-medium leading-snug text-navy">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </Reveal>
      </div>
    </main>
  )
}
