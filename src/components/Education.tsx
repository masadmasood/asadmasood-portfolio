import { GraduationCap } from 'lucide-react'

const milestones = [
  {
    code: 'BS',
    degree: 'BS Computer Science',
    school: 'GIFT University, Gujranwala',
    when: 'Completed September 2025',
    note: 'Completed while building VCCS as an independent product.',
    done: true,
  },
  {
    code: 'MS',
    degree: 'MS Software Engineering',
    school: 'University of Chenab, Gujrat',
    when: 'September 2025 to present',
    note: 'Studying alongside full-time engineering work.',
    done: false,
  },
]

export default function Education() {
  return (
    <section aria-labelledby="edu-title" className="relative overflow-hidden bg-navy py-28 text-white md:py-36">
      <svg aria-hidden viewBox="0 0 800 400" className="pointer-events-none absolute -right-40 -top-24 w-[56rem] opacity-60">
        <ellipse cx="400" cy="200" rx="380" ry="170" transform="rotate(-12 400 200)" fill="none" stroke="#9db4d6" strokeOpacity="0.18" />
        <ellipse cx="430" cy="220" rx="300" ry="120" transform="rotate(-12 430 220)" fill="none" stroke="#9db4d6" strokeOpacity="0.12" />
      </svg>

      <div className="shell relative">
        <div className="max-w-[36rem]">
          <h2 id="edu-title" className="t-h2 text-white">
            Education
          </h2>
          <p className="t-lead mt-6 text-white/70">
            A computer science foundation, now deepening into software engineering while building in production.
          </p>
        </div>

        <ol className="relative mt-20 grid gap-14 md:mt-24 md:grid-cols-2 md:gap-10">
          {/* track */}
          <span aria-hidden className="absolute left-[21px] top-0 h-full w-px bg-white/15 md:left-0 md:top-[21px] md:h-px md:w-full" />
          <span
            aria-hidden
            className="absolute left-[21px] top-0 h-1/2 w-px bg-brass-light md:left-0 md:top-[21px] md:h-px md:w-1/2"
          />
          <span
            aria-hidden
            className="absolute left-[21px] top-1/2 h-1/2 w-px border-l border-dashed border-brass-light/60 md:left-1/2 md:top-[21px] md:h-0 md:w-1/2 md:border-l-0 md:border-t"
          />

          {milestones.map((m) => (
            <li key={m.code} className="relative pl-16 md:pl-0">
              <span
                className={`absolute left-0 top-0 grid size-11 place-items-center rounded-full md:relative ${
                  m.done ? 'bg-brass-light text-navy' : 'border border-brass-light bg-navy text-brass-light'
                }`}
              >
                <GraduationCap size={19} strokeWidth={1.7} aria-hidden />
              </span>
              <div className="md:mt-10 md:pr-10">
                <p className="font-serif text-[clamp(4rem,8vw,7rem)] italic leading-[0.8] text-steel-light/40" aria-hidden>
                  {m.code}
                </p>
                <h3 className="mt-4 text-[clamp(1.5rem,2.3vw,2rem)] font-semibold leading-tight tracking-[-0.03em]">{m.degree}</h3>
                <p className="mt-1 text-white/75">{m.school}</p>
                <p className="t-small mt-4 font-medium text-brass-light">{m.when}</p>
                <p className="t-small mt-1 text-white/60">{m.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
