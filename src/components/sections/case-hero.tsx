import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Lock } from 'lucide-react'
import type { Project } from '@/types/content'
import { sectionCopy } from '@/data/sections'
import { mailto } from '@/data/site'
import { routes } from '@/lib/routes'
import { cn } from '@/lib/cn'
import ArrowRoll from '@/components/ui/arrow-roll'
import ButtonLink from '@/components/ui/button-link'
import ScrollParallax from '@/components/ui/scroll-parallax'
import SplitText from '@/components/ui/split-text'
import DesktopFrame from '@/components/visuals/desktop-frame'
import PhoneFrame from '@/components/visuals/phone-frame'
import ScaledScreen from '@/components/visuals/scaled-screen'
import { projectScreens, SCREEN_SIZE } from '@/components/visuals/screens'

/** Full-bleed hero: project photography graded in the product's colours, then its devices rising over the edge. */
export default function CaseHero({ project }: { project: Project }) {
  const { identity } = project
  const light = identity.palette.tone === 'light'
  const screens = projectScreens[project.slug]
  const meta = [
    { label: 'Role', value: project.role },
    { label: 'Timeline', value: project.period },
    { label: 'Duration', value: project.duration },
    { label: 'Client', value: project.client },
  ]

  return (
    <>
      <section
        className={cn(
          'relative isolate overflow-hidden pb-[clamp(10rem,26vw,24rem)] pt-28 md:pt-36',
          light ? 'text-[#111]' : 'cs-hero-dark text-white',
        )}
      >
        <Image
          src={identity.heroImage.src}
          alt=""
          fill
          priority
          sizes="100vw"
          // light heroes mirror the photo so its subject sits in the open space beside the copy
          className={cn('cs-hero-image -z-20 object-cover', light && '-scale-x-100')}
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background: light
              ? 'linear-gradient(90deg, rgb(255 255 255 / 0.96) 0%, rgb(255 255 255 / 0.86) 42%, rgb(255 255 255 / 0.25) 100%), linear-gradient(180deg, transparent 60%, #fff 100%)'
              : `linear-gradient(90deg, ${identity.palette.deep} 0%, ${identity.palette.deep}e6 38%, ${identity.palette.deep}59 100%), linear-gradient(180deg, transparent 55%, ${identity.palette.deep} 100%)`,
          }}
        />
        <div className="wrapper">
          <Link
            href={routes.section('work')}
            className={cn(
              'group -my-2 inline-flex items-center gap-2 py-2 text-sm font-medium transition-colors duration-200',
              light ? 'text-[#555] hover:text-[#111]' : 'text-white/70 hover:text-white',
            )}
          >
            <ArrowRoll direction="left" size={16} strokeWidth={1.85} />
            <span>Back to Selected Work</span>
          </Link>
          <p
            className="rise mt-10 flex items-center gap-3 text-[0.8125rem] font-bold uppercase tracking-[0.16em] [animation-delay:120ms]"
            style={{ color: light ? identity.palette.accent : identity.palette.tint }}
          >
            <span aria-hidden className="h-px w-8 bg-current" />
            Case Study {project.index} · {identity.kicker}
          </p>
          <SplitText
            as="h1"
            text={project.name}
            onMount
            delay={160}
            className="mt-5 text-[clamp(3.25rem,9vw,8rem)] font-bold leading-[0.95] tracking-[-0.045em]"
          />
          <p className={cn('rise mt-4 text-xl font-medium md:text-2xl [animation-delay:380ms]', light ? 'text-[#555]' : 'text-white/75')}>
            {project.fullName}
          </p>
          <p
            className={cn(
              'rise mt-6 max-w-[40rem] text-lg leading-relaxed md:text-xl [animation-delay:480ms]',
              light ? 'text-[#222]' : 'text-white/90',
            )}
          >
            {project.statement}
          </p>
          <dl
            className={cn(
              'rise mt-10 grid max-w-[52rem] grid-cols-2 gap-x-6 gap-y-5 rounded-[1.25rem] px-6 py-5 backdrop-blur-md sm:grid-cols-4 [animation-delay:600ms]',
              light ? 'bg-white/70 shadow-[0_0_0_1px_rgb(0_0_0/0.06)]' : 'bg-white/[0.07] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)]',
            )}
          >
            {meta.map((item) => (
              <div key={item.label}>
                <dt className={cn('text-[0.75rem] font-bold uppercase tracking-[0.12em]', light ? 'text-[#888]' : 'text-white/55')}>
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-[0.9375rem] font-semibold leading-snug">{item.value}</dd>
              </div>
            ))}
          </dl>
          <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:700ms]">
            {project.liveUrl && (
              <ButtonLink href={project.liveUrl} external variant={light ? 'primary' : 'light'}>
                Visit Live Site
              </ButtonLink>
            )}
            <ButtonLink href={mailto.project} variant={light ? 'outline' : 'outline-light'}>
              Start a Similar Project
            </ButtonLink>
          </div>
        </div>
      </section>

      {screens && (
        <div className="relative z-10 -mt-[clamp(8rem,22vw,21rem)]" style={{ '--cs-accent': identity.palette.accent } as CSSProperties}>
          <div className="wrapper">
            <ScrollParallax speed={-0.06} className="relative mx-auto max-w-[66rem] pb-[5%]">
              <DesktopFrame className="cs-device-rise mx-auto w-[84%]">
                <ScaledScreen {...SCREEN_SIZE.desktop} label={project.visuals.desktop}>
                  <screens.Desktop />
                </ScaledScreen>
              </DesktopFrame>
              <div className="cs-device-rise absolute bottom-0 right-0 w-[19%] [animation-delay:260ms]">
                <PhoneFrame>
                  <ScaledScreen {...SCREEN_SIZE.mobile} label={project.visuals.mobile}>
                    <screens.Mobile />
                  </ScaledScreen>
                </PhoneFrame>
              </div>
            </ScrollParallax>
            <p className="mx-auto mt-6 flex w-fit max-w-[40rem] items-start gap-2.5 text-[0.8125rem] leading-relaxed text-muted">
              <Lock size={14} strokeWidth={2} aria-hidden className="mt-[0.2rem] shrink-0" style={{ color: identity.palette.accent }} />
              {sectionCopy.caseStudy.disclaimer}
            </p>
          </div>
        </div>
      )}
    </>
  )
}
