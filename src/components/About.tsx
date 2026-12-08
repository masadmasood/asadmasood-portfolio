import { Clock, Globe2, MapPin } from 'lucide-react'
import portrait from '@/assets/portrait.webp'
import { useLocalTime } from '@/hooks'
import Reveal from './Reveal'

export default function About() {
  const time = useLocalTime()
  const details = [
    { icon: MapPin, label: 'Based In', value: 'Gujranwala, Punjab, Pakistan' },
    { icon: Clock, label: 'Local Time', value: `${time} · PKT (UTC+5)` },
    { icon: Globe2, label: 'Works With', value: 'Teams in the US, Canada & Pakistan' },
  ]

  return (
    <section id="about" aria-labelledby="about-title" className="bg-surface py-24 md:py-36">
      <div className="shell grid items-center gap-14 md:grid-cols-12 md:gap-12 lg:gap-16">
        <Reveal className="md:col-span-5">
          <figure className="group relative mx-auto max-w-[28rem]">
            <span
              aria-hidden
              className="pointer-events-none absolute -left-3.5 -top-3.5 h-1/3 w-2/5 rounded-tl-[2rem] border-l border-t border-bronze/50 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-x-1 group-hover:-translate-y-1"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[linear-gradient(180deg,#f3f1ec_0%,#e3ddd1_100%)]">
              <div aria-hidden className="absolute left-1/2 top-[14%] size-[60%] -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />
              <img
                src={portrait}
                alt="Portrait of Asad Masood"
                loading="lazy"
                className="relative z-10 mx-auto block h-full w-[98%] object-contain object-bottom transition-transform duration-[1200ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03]"
              />
            </div>
          </figure>
        </Reveal>

        <div className="md:col-span-7">
          <Reveal>
            <p className="t-eyebrow">About Me</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="about-title" className="t-h2 mt-4 max-w-[20ch]">
              A Product-Focused Engineer Who Enjoys Design and Engineering.
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="t-lead mt-7 max-w-[36rem] space-y-5 text-slate">
              <p>
                I&apos;m Asad Masood, a software and product engineer focused on turning complex workflows into clear
                interfaces and dependable systems.
              </p>
              <p>
                Whether building an AI career platform solo from scratch, engineering multi-role ERP approval queues, or
                modernizing a live New York City workforce system in React, I take ownership across interface,
                architecture, and delivery.
              </p>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy/[0.08] text-navy">
                    <Icon size={17} strokeWidth={1.85} aria-hidden />
                  </span>
                  <div>
                    <dt className="text-[0.8125rem] font-medium text-muted">{label}</dt>
                    <dd className="mt-0.5 text-[0.9375rem] font-bold leading-snug text-navy tabular-nums">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
