import { education } from '@/data'

export default function Education() {
  return (
    <section aria-labelledby="edu-title" className="bg-sand py-24 md:py-32">
      <div className="shell grid gap-12 md:grid-cols-12 md:gap-8">
        <h2 id="edu-title" className="t-h2 text-navy md:col-span-4">
          Education
        </h2>
        <ul className="md:col-span-7 md:col-start-6">
          {education.map((e) => (
            <li
              key={e.degree}
              className="grid gap-2 border-t border-navy/15 py-8 last:border-b sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8"
            >
              <div>
                <h3 className="text-[clamp(1.5rem,2.6vw,2.25rem)] font-semibold leading-tight tracking-[-0.03em] text-navy">
                  {e.degree}
                </h3>
                <p className="mt-1">{e.school}</p>
              </div>
              <p className="t-small text-muted">{e.period}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
