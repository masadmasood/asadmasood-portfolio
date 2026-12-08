import { ArrowUpRight } from 'lucide-react'
import logo from '@/assets/logo-navy.png'
import portrait from '@/assets/portrait.webp'
import Reveal from './Reveal'
import RollLabel from './RollLabel'
import SplitText from './SplitText'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative z-10 bg-surface py-24 shadow-[0_-40px_80px_-40px_rgb(22_34_56/0.28)] md:py-36">
      <div className="shell grid items-center gap-14 md:grid-cols-12 md:gap-12 lg:gap-16">
        <Reveal className="md:col-span-5" mask>
          <figure className="group relative mx-auto max-w-[28rem]">
            <span
              aria-hidden
              className="pointer-events-none absolute -left-3.5 -top-3.5 h-1/3 w-2/5 rounded-tl-[2rem] border-l border-t border-bronze/50 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-x-1 group-hover:-translate-y-1"
            />
            {/* matching bracket on the opposite corner */}
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-3.5 -right-3.5 h-1/3 w-2/5 rounded-br-[2rem] border-b border-r border-bronze/50 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-1 group-hover:translate-y-1"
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
          <SplitText
            id="about-title"
            text="A Product-Focused Engineer Who Enjoys Design and Engineering."
            className="t-h2 mt-4 max-w-[20ch]"
          />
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

          {/* signature sign-off */}
          <Reveal delay={240}>
            <div className="mt-11 flex max-w-[36rem] flex-wrap items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <img src={logo} alt="" className="h-14 w-auto" />
                <span aria-hidden className="h-12 w-px bg-navy/15" />
                <span className="leading-tight">
                  <span className="block text-lg font-bold tracking-[-0.02em] text-navy">Asad Masood</span>
                  <span className="mt-1 block text-[0.9375rem] text-muted">Software &amp; Product Engineer, Gujranwala</span>
                </span>
              </div>
              <a href="https://asadmasood.com/resume" target="_blank" rel="noreferrer" className="btn-outline group">
                <RollLabel>View Resume</RollLabel>
                <ArrowUpRight size={16} strokeWidth={1.85} aria-hidden />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
