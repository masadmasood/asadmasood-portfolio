'use client'

import type { MouseEvent, ReactNode } from 'react'
import { FileUser } from 'lucide-react'
import type { SectionId } from '@/types/content'
import { mainNavigation } from '@/data/navigation'
import { contact, mailto, site } from '@/data/site'
import { cn } from '@/lib/cn'
import GitHubIcon from '@/components/ui/icons/github-icon'
import LinkedInIcon from '@/components/ui/icons/linkedin-icon'
import ButtonLink from '@/components/ui/button-link'
import LiveClock from '@/components/ui/live-clock'

const EASE = 'ease-[cubic-bezier(0.19,1,0.22,1)]'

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
    className: cn('transition-[opacity,transform] duration-700', EASE, open ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'),
    style: { transitionDelay: open ? `${delay}ms` : '0ms' },
  })

  const contactBlock = enter(360)

  return (
    <div
      id="mobile-menu"
      data-lenis-prevent
      aria-hidden={!open}
      className={cn(
        'fixed inset-x-0 bottom-0 top-[4.5rem] flex flex-col overflow-y-auto bg-canvas transition-[opacity,visibility] duration-500 md:hidden',
        EASE,
        open ? 'visible opacity-100' : 'invisible opacity-0',
      )}
    >
      <ul className="shell flex flex-col gap-1 pt-6">
        {mainNavigation.map((link, index) => {
          const active = activeId === link.id
          const { className, style } = enter(80 + index * 50)
          return (
            <li key={link.id} className={className} style={style}>
              <a
                href={link.id === 'top' ? '/' : `/#${link.id}`}
                onClick={(event) => onNavigate(event, link.id)}
                tabIndex={tabIndex}
                aria-current={active ? 'true' : undefined}
                className={cn(
                  '-mx-3 flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors duration-300 active:bg-stone',
                  active && 'bg-stone',
                )}
              >
                <span className="w-6 text-[0.75rem] font-bold tabular-nums text-muted">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-[2rem] font-bold leading-tight tracking-[-0.035em] text-navy">{link.label}</span>
                {active && <span aria-hidden className="ml-auto size-2 rounded-full bg-detail" />}
              </a>
            </li>
          )
        })}
      </ul>

      <div className={cn('shell mt-auto pb-8 pt-10', contactBlock.className)} style={contactBlock.style}>
        <p className="t-eyebrow">Get in Touch</p>
        <ButtonLink href={mailto.connect} tabIndex={tabIndex} className="mt-5 w-full justify-center">
          Let&apos;s Connect
        </ButtonLink>
        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {MENU_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                tabIndex={tabIndex}
                className="group relative grid size-11 place-items-center rounded-full bg-stone text-navy transition-[background-color,color,transform] duration-200 ease-out hover:bg-navy hover:text-white focus-visible:bg-navy focus-visible:text-white active:scale-[0.92] active:bg-navy active:text-white"
              >
                {item.icon}
                {/* minimal tooltip with the link's name */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute bottom-full left-1/2 mb-2.5 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-full bg-navy px-3 py-1.5 text-[0.75rem] font-medium leading-none text-white opacity-0 shadow-[0_8px_18px_-8px_rgb(22_34_56/0.5)] transition-[opacity,transform] duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  {item.label}
                  <span className="absolute left-1/2 top-full -translate-x-1/2 border-x-[5px] border-t-[5px] border-x-transparent border-t-navy" />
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
