import type { Project } from '@/types/content'
import { sectionCopy } from '@/data/sections'
import LaptopFrame from '@/components/visuals/laptop-frame'
import PhoneFrame from '@/components/visuals/phone-frame'
import ScaledScreen from '@/components/visuals/scaled-screen'
import { SCREEN_SIZE, projectScreens } from '@/components/visuals/screens'
import Reveal from '@/components/ui/reveal'

/** Bento of a secondary desktop screen on a laptop and the phone view, each with a caption. */
export default function CaseStudyGallery({ project }: { project: Project }) {
  const screens = projectScreens[project.slug]
  if (!screens) return null
  const { Detail, Mobile } = screens
  const copy = sectionCopy.caseStudy
  return (
    <section aria-labelledby="gallery-title" className="py-12 md:py-16">
      <Reveal>
        <p className="t-eyebrow">Inside the Product</p>
        <h2 id="gallery-title" className="mt-3 text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold tracking-[-0.03em] text-navy">
          {copy.gallery}
        </h2>
        <p className="t-lead mt-3 max-w-[36rem] text-slate">{copy.galleryLead}</p>
      </Reveal>
      <div className="mt-10 grid gap-4 md:grid-cols-12 md:gap-5">
        <Reveal variant="soft" className="md:col-span-8">
          <figure className="flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-[linear-gradient(180deg,#efece6,#e3ded4)] glass-panel glass-fill px-[6%] pt-[8%]">
            <LaptopFrame>
              <ScaledScreen {...SCREEN_SIZE.desktop} label={project.visuals.detail}>
                <Detail />
              </ScaledScreen>
            </LaptopFrame>
            <figcaption className="mt-auto pb-6 pt-8 text-[0.9375rem] font-medium leading-snug text-navy/80">
              {project.visuals.detailCaption}
            </figcaption>
          </figure>
        </Reveal>
        <Reveal variant="soft" delay={120} className="md:col-span-4">
          <figure className="glass-smoke flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-navy px-[12%] pt-[12%]">
            <PhoneFrame className="mx-auto w-full max-w-[16rem]">
              <ScaledScreen {...SCREEN_SIZE.mobile} label={project.visuals.mobile}>
                <Mobile />
              </ScaledScreen>
            </PhoneFrame>
            <figcaption className="mt-auto pb-6 pt-8 text-[0.9375rem] font-medium leading-snug text-white/80">
              {project.visuals.mobileCaption}
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
