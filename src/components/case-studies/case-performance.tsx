import type { CaseStory } from '@/types/content'
import CaseWindow from './case-window'

export default function CasePerformance({ notes }: { notes: Extract<CaseStory, { mode: 'lifecycle' }>['performance'] }) {
  return (
    <section
      id="performance"
      aria-labelledby="performance-title"
      data-chapter="Performance"
      className="cs-chapter cs-section bg-navy text-white"
    >
      <div className="wrapper grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <p className="cs-eyebrow cs-chapter-eyebrow text-white/70">Engineering decisions</p>
          <h2 id="performance-title" className="section-title mt-5 text-white">
            When a week turns into thousands of rows
          </h2>
          {notes.map((note) => (
            <div key={note.title} className="mt-8">
              <h3 className="text-xl font-bold">{note.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-white/75">{note.detail}</p>
            </div>
          ))}
        </div>
        <CaseWindow />
      </div>
    </section>
  )
}
