import type { Project } from '@/data'

type Layout = 'right' | 'full' | 'left'

type Props = {
  project: Project
  layout: Layout
  bg: string
  dark?: boolean
}

export default function ProjectSection({ project, layout, bg, dark = false }: Props) {
  const tone = dark
    ? { title: 'text-cream', body: 'text-cream/75', meta: 'text-cream/60', rule: 'border-cream/15', link: 'text-brass-light' }
    : { title: 'text-navy', body: 'text-slate', meta: 'text-muted', rule: 'border-navy/15', link: 'text-navy' }

  const text = (
    <>
      <p className={`font-medium ${tone.title}`}>
        {project.name}
        <span className={`font-normal ${tone.meta}`}>, {project.fullName}</span>
      </p>
      <h3 className={`t-h3 mt-5 ${tone.title}`}>{project.statement}</h3>
      <p className={`mt-6 max-w-[36rem] ${tone.body}`}>{project.summary}</p>
    </>
  )

  const meta = (
    <>
      <dl className={`grid grid-cols-[6rem_1fr] gap-y-3 border-t pt-6 t-small ${tone.rule}`}>
        {project.details.map((d) => (
          <div key={d.label} className="contents">
            <dt className={tone.meta}>{d.label}</dt>
            <dd className={tone.title}>{d.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-medium">
        <a href={`#case-${project.id}`} className={`link-underline ${tone.link}`}>
          Read the case study
        </a>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className={`link-underline ${tone.link}`}>
            Visit vccs.com.pk
          </a>
        )}
      </div>
    </>
  )

  if (layout === 'full') {
    return (
      <section id={project.id} className="relative overflow-hidden" style={{ background: bg }}>
        <div className="shell grid gap-12 pt-24 md:grid-cols-12 md:gap-8 md:pt-36">
          <div className="md:col-span-7">{text}</div>
          <div className="md:col-span-4 md:col-start-9 md:self-end">{meta}</div>
        </div>
        <div className="relative left-1/2 -mb-[5%] mt-8 w-[160%] max-w-[1560px] -translate-x-1/2 md:mt-4 md:w-[106%]">
          <img src={project.image} alt={project.imageAlt} loading="lazy" className="w-full" />
        </div>
      </section>
    )
  }

  const isRight = layout === 'right'
  const fade = isRight
    ? 'linear-gradient(to right, transparent 0%, #000 22%)'
    : 'linear-gradient(to left, transparent 0%, #000 22%)'

  return (
    <section id={project.id} className="relative overflow-hidden" style={{ background: bg }}>
      {/* visual sits in the section background, bleeding off one edge */}
      <div
        className={`pointer-events-none absolute top-1/2 hidden w-[68vw] max-w-[1200px] -translate-y-1/2 md:block ${
          isRight ? 'right-[-10vw]' : 'left-[-10vw]'
        }`}
        style={{ maskImage: fade, WebkitMaskImage: fade }}
      >
        <img src={project.image} alt={project.imageAlt} loading="lazy" className="w-full" />
      </div>

      <div className="shell relative grid py-24 md:min-h-[54rem] md:grid-cols-12 md:items-center md:gap-8 md:py-36">
        <div className={`md:col-span-5 ${isRight ? '' : 'md:col-start-8'}`}>
          {text}
          <div className="mt-10">{meta}</div>
        </div>
      </div>

      {/* mobile: visual bleeds below the text */}
      <div className="-mt-6 mb-0 w-[150%] md:hidden" style={{ marginLeft: isRight ? '-6%' : '-44%' }}>
        <img src={project.image} alt="" aria-hidden loading="lazy" className="w-full" />
      </div>
    </section>
  )
}
