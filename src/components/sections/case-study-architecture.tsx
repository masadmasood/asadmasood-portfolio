import { ArrowDown, ArrowRight, Database, Layers, MonitorSmartphone, Server, type LucideIcon } from 'lucide-react'
import type { CaseStudy } from '@/types/content'
import { sectionCopy } from '@/data/sections'
import Reveal from '@/components/ui/reveal'

const LAYER_ICONS: LucideIcon[] = [MonitorSmartphone, Server, Database, Layers]

/** System layers as three connected columns, from the interface down to the data. */
export default function CaseStudyArchitecture({ layers }: { layers: CaseStudy['layers'] }) {
  const copy = sectionCopy.caseStudy
  return (
    <section aria-labelledby="architecture-title" className="py-12 md:py-16">
      <Reveal>
        <p className="t-eyebrow">Under the Hood</p>
        <h2 id="architecture-title" className="mt-3 text-[clamp(1.75rem,2.6vw,2.25rem)] font-bold tracking-[-0.03em] text-navy">
          {copy.architecture}
        </h2>
        <p className="t-lead mt-3 max-w-[36rem] text-slate">{copy.architectureLead}</p>
      </Reveal>
      <Reveal delay={120}>
        <div className="glass-smoke mt-10 flex flex-col items-stretch gap-3 rounded-[1.75rem] bg-navy p-3 md:flex-row md:p-4">
          {layers.map((layer, index) => {
            const Icon = LAYER_ICONS[index] ?? Layers
            return (
              <div key={layer.name} className="contents">
                <div className="flex-1 rounded-[1.25rem] bg-white/[0.06] p-6 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] md:p-7">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-white/10 text-white">
                      <Icon size={19} strokeWidth={1.75} aria-hidden />
                    </span>
                    <h3 className="text-[0.8125rem] font-bold uppercase tracking-[0.12em] text-[#c9b48f]">{layer.name}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {layer.items.map((item) => (
                      <li key={item} className="rounded-full bg-white/[0.08] px-3.5 py-1.5 text-[0.875rem] font-medium text-white/90">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {index < layers.length - 1 && (
                  <span aria-hidden className="grid place-items-center self-center text-white/40">
                    <ArrowRight size={18} className="hidden md:block" />
                    <ArrowDown size={18} className="md:hidden" />
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </Reveal>
    </section>
  )
}
