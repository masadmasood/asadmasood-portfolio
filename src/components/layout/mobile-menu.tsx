'use client'

import type { MouseEvent, ReactNode } from 'react'
import { ArrowRight, BriefcaseBusiness, FileUser, House, LayoutGrid, Route, UserRound, type LucideIcon } from 'lucide-react'
import type { SectionId } from '@/types/content'
import { mainNavigation } from '@/data/navigation'
import { contact, site } from '@/data/site'
import { routes } from '@/lib/routes'
import { cn } from '@/lib/cn'
import GitHubIcon from '@/components/ui/icons/github-icon'
import LinkedInIcon from '@/components/ui/icons/linkedin-icon'
import ButtonLink from '@/components/ui/button-link'
import LiveClock from '@/components/ui/live-clock'

const EASE = 'ease-[cubic-bezier(0.19,1,0.22,1)]'

const SECTION_ICONS: Partial<Record<SectionId, LucideIcon>> = {
  top: House,
  work: LayoutGrid,
  process: Route,
  about: UserRound,
  experience: BriefcaseBusiness,
}

const MENU_LINKS: Array<{ label: string; href: string; icon: ReactNode }> = [
  { label: 'LinkedIn', href: contact.linkedin, icon: <LinkedInIcon size={17} /> },
  { label: 'GitHub', href: contact.github, icon: <GitHubIcon size={17} /> },
  { label: 'Resume', href: contact.resume, icon: <FileUser size={18} strokeWidth={1.75} aria-hidden /> },
]

type Props = {
  open: boolean
  activeId: SectionId | null
  onNavigate: (event: MouseEvent<HTMLAnchorElement>, id: SectionId) => void
}

/** Full-screen mobile menu under the bar: staggered section links, contact and local time. */
export default function MobileMenu({ open, activeId, onNavigate }: Props) {
  const tabIndex = open ? 0 : -1
  const enter = (delay: number) => ({
    className: cn(
      'transition-[opacity,transform,translate,scale,rotate] duration-700',
      EASE,
      open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0',
    ),
    style: { transitionDelay: open ? `${delay}ms` : '0ms' },
  })

  const contactBlock = enter(360)

  return (
    <div
      id="mobile-menu"
      data-lenis-prevent
      aria-hidden={!open}
      className={cn(
        'glass-overlay fixed inset-x-0 bottom-0 top-[4.5rem] flex flex-col overflow-y-auto bg-canvas transition-[opacity,visibility] duration-500 md:hidden',
        EASE,
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
    >
      <ul className="shell flex flex-col gap-1 pt-6">
        {mainNavigation.map((link, index) => {
          const active = activeId === link.id
          const { className, style } = enter(80 + index * 50)
          const Icon = SECTION_ICONS[link.id]
          return (
            <li key={link.id} className={className} style={style}>
              <a
                href={link.id === 'top' ? '/' : `/#${link.id}`}
                onClick={(event) => onNavigate(event, link.id)}
                tabIndex={tabIndex}
                aria-current={active ? 'true' : undefined}
                className="group relative -mx-3 flex items-center gap-4 rounded-2xl px-3 py-2.5 [-webkit-touch-callout:none]"
              >
                {/* soft highlight fades in on hover, focus, press and for the current section */}
                <span
                  aria-hidden
                  className={cn(
                    'absolute inset-0 rounded-2xl bg-stone transition-opacity duration-300 ease-out',
                    active ? 'opacity-100' : 'opacity-0 group-hover:opacity-70 group-focus-visible:opacity-70 group-active:opacity-100',
                  )}
                />
                <span className="relative w-6 text-[0.75rem] font-bold tabular-nums text-muted">{String(index + 1).padStart(2, '0')}</span>
                <span
                  aria-hidden
                  className={cn(
                    'relative grid size-10 shrink-0 place-items-center rounded-xl transition-[background-color,color,box-shadow,scale] duration-300 ease-out group-active:scale-[0.94]',
                    active
                      ? 'glass-gloss bg-navy text-white shadow-[0_8px_18px_-10px_rgb(22_34_56/0.7)]'
                      : 'glass-chip bg-surface text-navy shadow-[0_0_0_1px_rgb(22_34_56/0.08)] group-hover:bg-navy group-hover:text-white group-hover:shadow-[0_8px_18px_-10px_rgb(22_34_56/0.7)]',
                  )}
                >
                  {Icon && <Icon size={18} strokeWidth={1.8} />}
                </span>
                <span className="relative text-[2rem] font-bold leading-tight tracking-[-0.035em] text-navy">{link.label}</span>
                {/* trailing marker: gold dot for the current section, arrow nudging in on hover */}
                <span aria-hidden className="relative ml-auto grid size-6 place-items-center">
                  <span
                    className={cn(
                      'absolute size-2 rounded-full bg-detail transition-[opacity,scale] duration-300 ease-out',
                      active ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
                    )}
                  />
                  {!active && (
                    <ArrowRight
                      size={18}
                      strokeWidth={1.85}
                      className="-translate-x-1.5 text-navy opacity-0 transition-[opacity,translate] duration-300 ease-out group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  )}
                </span>
              </a>
            </li>
          )
        })}
      </ul>

      <div className={cn('shell mt-auto pb-8 pt-10', contactBlock.className)} style={contactBlock.style}>
        <p className="t-eyebrow">Get in Touch</p>
        <ButtonLink
          href={routes.section('contact')}
          onClick={(event) => onNavigate(event, 'contact')}
          tabIndex={tabIndex}
          className="mt-5 w-full justify-center"
        >
          Let&apos;s Connect
        </ButtonLink>
        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {MENU_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                {...(item.href.startsWith('/') ? {} : { target: '_blank', rel: 'noreferrer' })}
                aria-label={item.label}
                tabIndex={tabIndex}
                className="glass-chip group relative grid size-11 place-items-center rounded-full bg-stone text-navy transition-[background-color,color,scale] duration-300 ease-out hover:bg-navy hover:text-white focus-visible:bg-navy focus-visible:text-white active:scale-[0.94] active:bg-navy active:text-white"
              >
                {item.icon}
                {/* light tooltip so it never merges with the navy hover fill */}
                <span
                  aria-hidden
                  className="glass-tooltip pointer-events-none absolute bottom-full left-1/2 mb-3 -translate-x-1/2 translate-y-1.5 scale-95 whitespace-nowrap rounded-lg bg-surface px-3 py-2 text-[0.75rem] font-semibold leading-none text-navy opacity-0 shadow-[0_0_0_1px_rgb(22_34_56/0.1),0_12px_28px_-10px_rgb(22_34_56/0.45)] transition-[opacity,translate,scale] duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-hover:delay-75 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100"
                >
                  {item.label}
                  <span className="absolute left-1/2 top-full size-2.5 -translate-x-1/2 -translate-y-[5px] rotate-45 rounded-[2px] bg-surface shadow-[1px_1px_0_rgb(22_34_56/0.1)] glass-tooltip" />
                </span>
              </a>
            ))}
          </div>
          <p className="text-right text-[0.8125rem] leading-snug text-muted tabular-nums">
            {site.location.city}, {site.location.country}
            <br />
            <span className="inline-flex items-center gap-1.5 font-medium text-navy">
              <LiveClock /> {site.location.timeZoneLabel}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
