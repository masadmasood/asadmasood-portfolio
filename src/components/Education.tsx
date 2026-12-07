import { GraduationCap } from 'lucide-react'
import { education } from '@/data'

/** Refined light-canvas academic milestone timeline that complements Experience. */
export default function Education() {
  return (
    <section aria-labelledby="edu-title" className="border-y border-line bg-surface py-24 md:py-32">
      <div className="shell grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <p className="t-eyebrow">Education</p>
          <h2 id="edu-title" className="t-h2 mt-4">
            Education
          </h2>
          <p className="t-lead mt-5 max-w-[22rem] text-slate">
            Academic foundations in computer science and software engineering.
          </p>
        </div>

        <ol className="relative md:col-span-7 md:col-start-6">
          {/* subtle vertical milestone track */}
          <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-line" />

          {education.map((item) => {
            const current = item.status === 'In Progress'
            return (
              <li key={item.degree} className="relative pb-12 pl-16 last:pb-0">
                <span
                  aria-hidden
                  className={`absolute left-0 top-0.5 grid size-10 place-items-center rounded-full ${
                    current
                      ? 'border-2 border-navy bg-surface text-navy'
                      : 'bg-navy text-white'
                  }`}
                >
                  <GraduationCap size={18} strokeWidth={1.8} />
                </span>

                <p className="t-small font-medium text-accent tabular-nums">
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
    </section>
  )
}
