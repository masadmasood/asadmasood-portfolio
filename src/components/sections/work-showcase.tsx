import { projects } from '@/data/projects'
import { sectionCopy } from '@/data/sections'
import SectionHeading from '@/components/ui/section-heading'
import ProjectScene from './project-scene'
import ProjectSheets from './project-sheets'

const copy = sectionCopy.work

export default function WorkShowcase() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative z-10 bg-surface pt-24 md:pt-32">
      <SectionHeading
        className="wrapper"
        eyebrow={copy.eyebrow}
        title={copy.title}
        titleId="work-title"
        lead={copy.lead}
        titleClassName="max-w-[18ch]"
        leadClassName="max-w-[38rem]"
      />

      <ProjectSheets>
        {projects.map((project, index) => (
          <article
            key={project.slug}
            id={project.slug}
            aria-label={project.name}
            className="sticky top-0"
            style={{ zIndex: index + 1 }}
          >
            <div
              className={`relative flex min-h-screen items-center overflow-hidden bg-surface ${
                index > 0 ? 'shadow-[0_-40px_80px_-40px_rgb(22_34_56/0.3)]' : ''
              }`}
            >
              <div data-sheet-inner className="w-full pb-16 pt-24 lg:pb-24 lg:pt-28">
                <ProjectScene project={project} imageLeft={index % 2 === 1} />
              </div>
            </div>
          </article>
        ))}
      </ProjectSheets>
    </section>
  )
}
