import { useEffect, useRef, useState } from 'react'
import { GraduationCap } from 'lucide-react'
import { education, experience } from '@/data'

/**
 * Unified continuous scroll-activated timeline flowing seamlessly from Experience into Education.
 * Distinct sticky headings start each chapter on the left while one continuous progressive rail
 * runs straight down the right column.
 */
export default function Experience() {
  const expListRef = useRef<HTMLOListElement>(null)
  const eduListRef = useRef<HTMLOListElement>(null)
  const [expProgress, setExpProgress] = useState(0)
  const [eduProgress, setEduProgress] = useState(0)
  const [active, setActive] = useState(-1)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const mark = window.innerHeight * 0.55
      const expEl = expListRef.current
      const eduEl = eduListRef.current
      if (expEl) {
        const r = expEl.getBoundingClientRect()
        setExpProgress(Math.min(1, Math.max(0, (mark - r.top) / r.height)))
      }
      if (eduEl) {
        const r = eduEl.getBoundingClientRect()
        setEduProgress(Math.min(1, Math.max(0, (mark - r.top) / r.height)))
      }
      const dots = [
        ...(expEl ? Array.from(expEl.querySelectorAll<HTMLElement>('[data-dot]')) : []),
        ...(eduEl ? Array.from(eduEl.querySelectorAll<HTMLElement>('[data-dot]')) : []),
      ]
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

  const expCount = experience.length

  return (
    <section id="experience" aria-labelledby="exp-title" className="bg-canvas py-24 md:py-36">
      <div className="shell">
        {/* Chapter 1: Experience */}
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4 md:pb-20">
            <div className="md:sticky md:top-28">
              <p className="t-eyebrow">Experience</p>
              <h2 id="exp-title" className="t-h2 mt-4">
                Experience
              </h2>
              <p className="t-lead mt-5 max-w-[22rem] text-slate">
                From on-site UI engineering to owning production software for teams in New York and Vancouver.
              </p>
            </div>
          </div>

          <ol ref={expListRef} className="relative pb-16 md:col-span-7 md:col-start-6 md:pb-24">
            {/* Rail runs right to the bottom edge so it connects seamlessly into Education */}
            <span aria-hidden className="absolute bottom-0 left-[7px] top-2 w-px bg-line" />
            <span
              aria-hidden
              className="absolute left-[7px] top-2 w-px origin-top bg-navy transition-[height] duration-150"
              style={{ height: `calc(${expProgress * 100}% - 0.5rem)` }}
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
                  <p
                    className={`t-small font-medium tabular-nums transition-colors duration-300 ${
                      on ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    {job.period}
                  </p>
                  <h3 className="mt-1.5 text-[1.4rem] font-bold leading-tight tracking-[-0.024em] text-navy">
                    {job.role}
                  </h3>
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

        {/* Chapter 2: Education — distinct heading on the left, unbroken continuous rail on the right */}
        <div id="education" aria-labelledby="edu-title" className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="pt-4 md:col-span-4 md:pt-0">
            <div className="md:sticky md:top-28">
              <p className="t-eyebrow">Education</p>
              <h2 id="edu-title" className="t-h2 mt-4">
                Education
              </h2>
              <p className="t-lead mt-5 max-w-[22rem] text-slate">
                Academic foundations in computer science and software engineering.
              </p>
            </div>
          </div>

          <ol ref={eduListRef} className="relative md:col-span-7 md:col-start-6">
            <span aria-hidden className="absolute bottom-6 left-[7px] top-0 w-px bg-line" />
            <span
              aria-hidden
              className="absolute left-[7px] top-0 w-px origin-top bg-navy transition-[height] duration-150"
              style={{ height: `calc(${eduProgress * 100}% - 1.5rem)` }}
            />
            {education.map((item, j) => {
              const on = expCount + j <= active
              return (
                <li key={item.degree} className="relative pb-12 pl-11 last:pb-0">
                  <span
                    data-dot
                    aria-hidden
                    className={`absolute -left-[9px] top-1 grid size-8 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ease-out ${
                      on ? 'scale-105 border-navy bg-navy text-white' : 'border-line bg-canvas text-muted'
                    }`}
                  >
                    <GraduationCap size={15} strokeWidth={1.85} />
                  </span>
                  <p
                    className={`t-small font-medium tabular-nums transition-colors duration-300 ${
                      on ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    {item.period}
                    <span className="text-muted"> · {item.status}</span>
                  </p>
                  <h3 className="mt-1.5 text-[1.4rem] font-bold leading-tight tracking-[-0.024em] text-navy">
                    {item.degree}
                  </h3>
                  <p className="mt-1 font-medium text-navy/85">{item.school}</p>
                  <p className="mt-3 max-w-[36rem] text-slate">{item.detail}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
