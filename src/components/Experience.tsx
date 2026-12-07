import { useEffect, useRef, useState } from 'react'
import { experience } from '@/data'

export default function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const list = listRef.current
      if (!list) return
      const mark = window.innerHeight * 0.55
      const rect = list.getBoundingClientRect()
      setProgress(Math.min(1, Math.max(0, (mark - rect.top) / rect.height)))
      const dots = list.querySelectorAll<HTMLElement>('[data-dot]')
      let a = -1
      dots.forEach((d, i) => {
        if (d.getBoundingClientRect().top < mark) a = i
      })
      setActive(a)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="experience" aria-labelledby="exp-title" className="bg-canvas py-24 md:py-36">
      <div className="shell grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <p className="t-eyebrow">Experience</p>
            <h2 id="exp-title" className="t-h2 mt-4">
              Experience
            </h2>
            <p className="t-lead mt-5 max-w-[22rem] text-slate">
              From on-site UI engineering to owning production software for teams in New York and Vancouver.
            </p>
          </div>
        </div>

        <ol ref={listRef} className="relative md:col-span-7 md:col-start-6">
          {/* scroll-driven rail */}
          <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-px bg-line" />
          <span
            aria-hidden
            className="absolute left-[7px] top-2 w-px origin-top bg-navy transition-[height] duration-150"
            style={{ height: `calc(${progress * 100}% - 1rem)` }}
          />
          {experience.map((job, i) => {
            const on = i <= active
            return (
              <li key={job.org} className="relative pb-14 pl-11 last:pb-0">
                <span
                  data-dot
                  aria-hidden
                  className={`absolute left-0 top-2 size-[15px] rounded-full border-2 transition-[transform,background-color,border-color] duration-300 ease-out ${
                    on ? 'scale-110 border-navy bg-navy' : 'border-line bg-canvas'
                  }`}
                />
                <p className={`t-small font-medium tabular-nums transition-colors duration-300 ${on ? 'text-accent' : 'text-muted'}`}>
                  {job.period}
                </p>
                <h3 className="mt-1.5 text-[1.4rem] font-bold leading-tight tracking-[-0.024em] text-navy">{job.role}</h3>
                <p className="mt-1 font-medium text-navy/85">
                  {job.org}
                  <span className="font-normal text-muted"> · {job.place}</span>
                </p>
                <p className="mt-3 max-w-[36rem] text-slate">{job.body}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
