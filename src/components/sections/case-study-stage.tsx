import { Lock } from 'lucide-react'
import type { Project } from '@/types/content'
import { sectionCopy } from '@/data/sections'
import DesktopFrame from '@/components/visuals/desktop-frame'
import PhoneFrame from '@/components/visuals/phone-frame'
import ScaledScreen from '@/components/visuals/scaled-screen'
import { SCREEN_SIZE, projectScreens } from '@/components/visuals/screens'
import Reveal from '@/components/ui/reveal'

/** Case study hero visual: a desktop display with the phone view beside it, plus the NDA note. */
export default function CaseStudyStage({ project }: { project: Project }) {
  const screens = projectScreens[project.slug]
  if (!screens) return null
  const { Desktop, Mobile } = screens
  return (
    <div className="relative overflow-hidden bg-[linear-gradient(180deg,#ece8e0_0%,#e2ddd3_100%)] glass-panel glass-fill pb-10 pt-12 md:pb-14 md:pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[8%] size-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.7),transparent)]"
      />
      <div className="shell relative">
        <Reveal variant="soft" className="relative mx-auto max-w-[68rem] pb-[3%]">
          <DesktopFrame className="mx-auto w-[88%] md:w-[80%]">
            <ScaledScreen {...SCREEN_SIZE.desktop} label={project.visuals.desktop}>
              <Desktop />
            </ScaledScreen>
          </DesktopFrame>
          <div className="device-phone absolute bottom-0 right-0 w-[21%] md:right-[2%] md:w-[18%]">
            <PhoneFrame>
              <ScaledScreen {...SCREEN_SIZE.mobile} label={project.visuals.mobile}>
                <Mobile />
              </ScaledScreen>
            </PhoneFrame>
          </div>
        </Reveal>
        <p className="mx-auto mt-8 flex w-fit max-w-[40rem] items-start gap-2.5 text-[0.8125rem] leading-relaxed text-navy/70 md:mt-10">
          <Lock size={14} strokeWidth={2} aria-hidden className="mt-[0.2rem] shrink-0 text-detail" />
          {sectionCopy.caseStudy.disclaimer}
        </p>
      </div>
    </div>
  )
}
