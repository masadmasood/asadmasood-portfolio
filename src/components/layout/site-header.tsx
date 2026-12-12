'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import type { SectionId } from '@/types/content'
import { extraSectionLabels, mainNavigation, trackedSections } from '@/data/navigation'
import { images, site, mailto } from '@/data/site'
import { useScrollFrame } from '@/hooks/use-scroll-frame'
import { useSectionNavigation } from '@/hooks/use-section-navigation'
import { routes } from '@/lib/routes'
import { lockScroll } from '@/lib/smooth-scroll'
import { cn } from '@/lib/cn'
import ButtonLink from '@/components/ui/button-link'
import RollLabel from '@/components/ui/roll-label'
import MobileMenu from './mobile-menu'

const EASE = 'ease-[cubic-bezier(0.19,1,0.22,1)]'
const NAV_LOCK_MS = 1300
const SPY_LINE = 0.38
const SETTLE_MS = 450

type Indicator = { left: number; right: number; direction: 1 | -1; mode: 'instant' | 'appear' | 'slide' }

export default function SiteHeader() {
  const { navigateToSection, onHome, pathname } = useSectionNavigation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [section, setSection] = useState<SectionId | null>(onHome ? 'top' : null)
  const activeId = section && mainNavigation.some((link) => link.id === section) ? section : null
  const [indicator, setIndicator] = useState<Indicator | null>(null)
  const activeRef = useRef(activeId)
  const settleUntil = useRef(0)
  const reappear = useRef(false)
  const listRef = useRef<HTMLUListElement>(null)
  const linkRefs = useRef<Partial<Record<SectionId, HTMLAnchorElement | null>>>({})
  const navLock = useRef<{ id: SectionId; until: number } | null>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const maxScroll = useRef(0)

  useEffect(() => {
    const measure = () => {
      maxScroll.current = document.documentElement.scrollHeight - window.innerHeight
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    window.addEventListener('resize', measure)
    const release = () => {
      navLock.current = null
    }
    window.addEventListener('wheel', release, { passive: true })
    window.addEventListener('touchstart', release, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchstart', release)
    }
  }, [])

  useScrollFrame(() => {
    const y = window.scrollY
    const max = maxScroll.current
    if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max).toFixed(4) : 0})`
    setScrolled((previous) => (previous ? y > 40 : y > 120))
    if (!onHome) {
      setSection(null)
      return
    }
    const lock = navLock.current
    if (lock && performance.now() < lock.until) {
      setSection(lock.id)
      return
    }
    navLock.current = null
    const line = window.innerHeight * SPY_LINE
    let current: SectionId = 'top'
    for (const id of trackedSections) {
      const section = document.getElementById(id)
      if (section && section.getBoundingClientRect().top <= line) current = id
    }
    setSection(current)
  }, [onHome])

  useEffect(() => {
    lockScroll(open)
    if (!open) return
    const desktop = window.matchMedia('(min-width: 768px)')
    const onChange = () => desktop.matches && setOpen(false)
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    desktop.addEventListener('change', onChange)
    window.addEventListener('keydown', onKey)
    return () => {
      desktop.removeEventListener('change', onChange)
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [open])

  useEffect(() => setOpen(false), [pathname])

  const placeIndicator = (motion: 'instant' | 'auto') => {
    const id = activeRef.current
    const link = id ? linkRefs.current[id] : null
    const list = link?.offsetParent
    if (!link || !(list instanceof HTMLElement)) return
    const left = link.offsetLeft
    const right = list.offsetWidth - (left + link.offsetWidth)
    const appear = reappear.current
    reappear.current = false
    setIndicator((previous) => {
      if (previous && previous.left === left && previous.right === right) return previous
      const mode: Indicator['mode'] = motion === 'instant' || !previous ? 'instant' : appear ? 'appear' : 'slide'
      return { left, right, direction: previous && left < previous.left ? -1 : 1, mode }
    })
  }

  useLayoutEffect(() => {
    settleUntil.current = performance.now() + SETTLE_MS
    const instant = () => placeIndicator('instant')
    instant()
    const observer = new ResizeObserver(instant)
    if (listRef.current) observer.observe(listRef.current)
    void document.fonts?.ready.then(instant)
    return () => observer.disconnect()
  }, [])

  useLayoutEffect(() => {
    activeRef.current = activeId
    if (!activeId) {
      reappear.current = true
      return
    }
    placeIndicator(performance.now() < settleUntil.current ? 'instant' : 'auto')
  }, [activeId])

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    navigateToSection(event, id, () => {
      navLock.current = { id, until: performance.now() + NAV_LOCK_MS }
      setSection(id)
      if (open) lockScroll(false)
      setOpen(false)
    })
  }

  const sectionLabel =
    section && section !== 'top' ? (mainNavigation.find((link) => link.id === section)?.label ?? extraSectionLabels[section] ?? '') : ''
  const stepAside = scrolled ? 'md:pointer-events-none md:-translate-y-4 md:opacity-0' : 'md:translate-y-0 md:opacity-100'

  return (
    <header data-top={!scrolled} className="fixed inset-x-0 top-0 z-50">
      <span
        aria-hidden
        className={cn(
          'absolute inset-0 bg-canvas transition-shadow duration-500 md:hidden',
          scrolled && !open && 'shadow-[0_1px_0_rgb(22_34_56/0.06),0_14px_30px_-20px_rgb(22_34_56/0.35)]',
        )}
      >
        <span
          ref={progressRef}
          className={cn(
            'absolute inset-x-0 bottom-0 h-[2px] origin-left bg-navy transition-opacity duration-300',
            scrolled && !open ? 'opacity-100' : 'opacity-0',
          )}
          style={{ transform: 'scaleX(0)' }}
        />
      </span>

      <nav aria-label="Main" className="wrapper relative flex h-[4.5rem] items-center justify-between md:h-20">
        <Link
          href={routes.home}
          prefetch={false}
          onClick={(event) => goTo(event, 'top')}
          aria-label={`${site.name}, home`}
          className={cn(
            'inline-flex items-center py-2 transition-[opacity,transform,translate,scale,rotate] duration-700',
            EASE,
            stepAside,
          )}
        >
          <Image
            src={images.logo.src}
            alt=""
            width={images.logo.width}
            height={images.logo.height}
            loading="eager"
            data-brand-logo
            className="h-9 w-auto [filter:drop-shadow(0_1px_1px_rgb(22_34_56/0.06))_drop-shadow(0_6px_14px_rgb(22_34_56/0.12))] [transform:translateZ(0)] md:h-10"
          />
          <span
            aria-hidden
            className={cn(
              'ml-3.5 flex items-center gap-3.5 transition-opacity duration-500 md:hidden',
              scrolled && !open && sectionLabel ? 'opacity-100' : 'opacity-0',
            )}
          >
            <span className="h-5 w-px bg-navy/15" />
            <span className="relative block h-[1.3em] overflow-hidden text-[0.9375rem] font-medium leading-[1.3] text-navy">
              <span key={sectionLabel} className="section-roll block">
                {sectionLabel}
              </span>
            </span>
          </span>
        </Link>

        <div className="pointer-events-none absolute inset-x-0 top-0 hidden justify-center pt-4 md:flex">
          <div className="pointer-events-auto relative">
            <span
              aria-hidden
              className={cn(
                'absolute inset-0 rounded-full bg-white/95 shadow-[0_22px_50px_-22px_rgb(22_34_56/0.45),0_4px_12px_-6px_rgb(22_34_56/0.12),0_0_0_1px_rgb(22_34_56/0.06)] transition-[opacity,transform,translate,scale,rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]',
                scrolled ? 'scale-100 opacity-100' : 'scale-[0.96] opacity-0',
              )}
            />
            <ul ref={listRef} className="relative flex items-center gap-0.5 p-1.5">
              {indicator && (
                <span
                  aria-hidden
                  className={cn(
                    'pointer-events-none absolute bottom-1.5 top-1.5 rounded-full bg-navy shadow-[0_6px_14px_-6px_rgb(22_34_56/0.6)] ease-[cubic-bezier(0.65,0,0.35,1)]',
                    activeId ? 'opacity-100' : 'opacity-0',
                  )}
                  style={{
                    left: indicator.left,
                    right: indicator.right,
                    ...(indicator.mode === 'slide'
                      ? {
                          transitionProperty: 'left, right, opacity',
                          transitionDuration: indicator.direction > 0 ? '520ms, 380ms, 300ms' : '380ms, 520ms, 300ms',
                          transitionDelay: indicator.direction > 0 ? '110ms, 0ms, 0ms' : '0ms, 110ms, 0ms',
                        }
                      : { transitionProperty: indicator.mode === 'appear' ? 'opacity' : 'none', transitionDuration: '300ms' }),
                  }}
                />
              )}
              {mainNavigation.map((link) => {
                const active = activeId === link.id
                return (
                  <li key={link.id}>
                    <Link
                      ref={(element) => {
                        linkRefs.current[link.id] = element
                      }}
                      href={routes.section(link.id)}
                      prefetch={false}
                      onClick={(event) => goTo(event, link.id)}
                      aria-current={active ? 'true' : undefined}
                      className={cn(
                        'nav-link group relative flex h-9 items-center rounded-full px-3 pb-px text-[0.875rem] font-medium transition-colors duration-500 lg:px-4 lg:text-[0.9375rem]',
                        active ? 'text-white' : 'text-slate hover:text-navy',
                        active && !indicator && 'bg-navy shadow-[0_6px_14px_-6px_rgb(22_34_56/0.6)]',
                      )}
                    >
                      <RollLabel>{link.label}</RollLabel>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        <div className={cn('flex items-center gap-3 transition-[opacity,transform,translate,scale,rotate] duration-700', EASE, stepAside)}>
          <ButtonLink href={mailto.connect} className="header-cta hidden h-11 md:inline-flex">
            Let&apos;s Connect
          </ButtonLink>
          <MenuToggle open={open} onToggle={() => setOpen((value) => !value)} />
        </div>
      </nav>

      <MobileMenu open={open} activeId={activeId} onNavigate={goTo} />
    </header>
  )
}

function MenuToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="mobile-menu"
      aria-label={open ? 'Close menu' : 'Open menu'}
      className="group inline-flex h-11 items-center gap-3 rounded-full bg-navy pl-4 pr-3.5 text-[0.875rem] font-medium text-white shadow-[0_10px_24px_-12px_rgb(22_34_56/0.6)] transition-transform duration-150 active:scale-[0.96] md:hidden"
    >
      <span className="relative block h-[1.3em] overflow-hidden leading-[1.3]">
        <span className={cn('block transition-transform duration-500', EASE, open && '-translate-y-full')}>Menu</span>
        <span className={cn('absolute inset-x-0 top-full block transition-transform duration-500', EASE, open && '-translate-y-full')}>
          Close
        </span>
      </span>
      <span aria-hidden className="relative block h-3 w-[18px]">
        <span
          className={cn(
            'absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500',
            EASE,
            open ? 'top-[5px] rotate-45' : 'top-[2px]',
          )}
        />
        <span
          className={cn(
            'absolute left-0 h-[1.5px] rounded-full bg-current transition-[transform,translate,scale,rotate,width] duration-500',
            EASE,
            open ? 'top-[5px] w-full -rotate-45' : 'top-[8px] w-[12px]',
          )}
        />
      </span>
    </button>
  )
}
