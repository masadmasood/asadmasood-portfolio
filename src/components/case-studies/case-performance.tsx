import type { CaseStory } from '@/types/content'
import Reveal from '@/components/ui/reveal'
import { cn } from '@/lib/cn'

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
        <Reveal className="mx-auto w-full max-w-[30rem]">
          <figure aria-label="Only rows within the visible window need to be drawn">
            <div aria-hidden className="relative grid gap-1.5 border-y border-white/15 py-3">
              {Array.from({ length: 15 }, (_, i) => (
                <div
                  key={i}
                  className={cn(
                    'grid h-4 grid-cols-[2rem_1fr_20%_18%] items-center gap-4 px-4',
                    i < 5 || i > 9 ? 'opacity-25' : 'opacity-100',
                  )}
                >
                  <span className="font-mono text-xs tabular-nums">{1041 + i}</span>
                  <span className="h-1.5 rounded-sm bg-white/70" style={{ width: `${55 + ((i * 13) % 43)}%` }} />
                  <span className="h-1.5 rounded-sm bg-white/60" />
                  <span className="h-1.5 rounded-sm bg-white/45" />
                </div>
              ))}
              <div className="absolute inset-x-0 top-1/2 h-[6.875rem] -translate-y-1/2 rounded-md border border-rose-300 bg-rose-300/10" />
            </div>
            <figcaption className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <span className="size-3 rounded-sm border border-rose-300 bg-rose-300/10" />
                Rendered rows
              </span>
              <span className="flex items-center gap-2">
                <span className="size-3 rounded-sm bg-white/25" />
                Off-screen data
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
