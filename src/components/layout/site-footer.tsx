import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { footerNavigation } from '@/data/navigation'
import { projects } from '@/data/projects'
import { sectionCopy } from '@/data/sections'
import { images, mailto, site, socialLinks } from '@/data/site'
import { routes } from '@/lib/routes'
import ButtonLink from '@/components/ui/button-link'
import CopyEmailButton from '@/components/ui/copy-email-button'
import LiveClock from '@/components/ui/live-clock'
import RollLabel from '@/components/ui/roll-label'
import SplitText from '@/components/ui/split-text'
import FooterReveal from './footer-reveal'
import SectionLink from './section-link'

const LABEL = 'text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-white/55 sm:text-[0.75rem] sm:tracking-[0.14em]'
const LINK =
  'group -my-2 inline-flex items-center gap-1.5 py-2 text-[0.875rem] font-medium leading-snug text-white/80 transition-[color,opacity] duration-300 hover:text-white active:opacity-60 sm:text-[0.9375rem]'
const SOCIAL_LINK = `${LINK} relative after:absolute after:bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-white/50 after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.19,1,0.22,1)] hover:after:scale-x-100`

export default function SiteFooter() {
  return (
    <footer
      id="contact"
      className="relative z-0 overflow-hidden bg-navy text-white [@media(min-width:1024px)_and_(min-height:720px)]:sticky [@media(min-width:1024px)_and_(min-height:720px)]:bottom-0"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-[10%] -top-[35%] size-[48rem] rounded-full bg-[radial-gradient(closest-side,rgb(155_177_209/0.14),transparent)]" />
        <div className="absolute -bottom-[40%] right-[10%] size-[40rem] rounded-full bg-[radial-gradient(closest-side,rgb(142_127_107/0.12),transparent)]" />
      </div>

      <FooterReveal>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <SectionLink section="top" aria-label={`${site.name}, home`} className="group inline-block">
              <Image
                src={images.logoLight.src}
                alt=""
                width={images.logoLight.width}
                height={images.logoLight.height}
                className="h-11 w-auto transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.04] md:h-12"
              />
            </SectionLink>

            <p className="mt-16 inline-flex items-center gap-2.5 text-[0.875rem] font-medium text-white/65 md:mt-20">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>
              {site.availability}
            </p>
            <SplitText
              text={sectionCopy.footer.title}
              className="mt-7 max-w-[15ch] text-[clamp(2.3rem,4.8vw,4.25rem)] font-bold leading-[1.1] tracking-[-0.04em] text-white"
            />

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href={mailto.connect} variant="light">
                Let&apos;s Connect
              </ButtonLink>
              <CopyEmailButton />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-x-6 sm:gap-x-10 lg:col-span-5 lg:self-end lg:pb-2">
            <nav aria-label="Navigate">
              <p className={LABEL}>Navigate</p>
              <ul className="mt-5 space-y-3">
                {footerNavigation.map((link) => (
                  <li key={link.id}>
                    <SectionLink section={link.id} className={LINK}>
                      <RollLabel>{link.label}</RollLabel>
                    </SectionLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Case studies">
              <p className={LABEL}>Case Studies</p>
              <ul className="mt-5 space-y-3">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link href={routes.project(project.slug)} prefetch={false} className={LINK}>
                      <RollLabel>{project.name}</RollLabel>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Connect">
              <p className={LABEL}>Connect</p>
              <ul className="mt-5 space-y-3">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noreferrer" className={SOCIAL_LINK}>
                      <RollLabel>{link.label}</RollLabel>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={2}
                        aria-hidden
                        className="-translate-x-1 translate-y-1 opacity-0 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start gap-3 border-t border-white/10 py-7 text-[0.8125rem] text-white/65 sm:flex-row sm:items-center sm:justify-between md:mt-24 md:text-[0.875rem]">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>
              {site.location.city}, {site.location.country}
            </span>
            <span aria-hidden className="text-white/25">
              ·
            </span>
            <LiveClock className="text-[1.0625rem] font-bold leading-none tracking-[-0.01em] text-white md:text-[1.125rem]" />
            <span>{site.location.timeZoneLabel}</span>
          </p>
        </div>
      </FooterReveal>
    </footer>
  )
}
