import Image from 'next/image'
import { contact, images, site } from '@/data/site'
import { sectionCopy } from '@/data/sections'
import ArrowRoll from '@/components/ui/arrow-roll'
import Reveal from '@/components/ui/reveal'
import RollLabel from '@/components/ui/roll-label'
import ScrollHighlight from '@/components/ui/scroll-highlight'
import SplitText from '@/components/ui/split-text'

const copy = sectionCopy.about

/** Portrait, story paragraphs that light up as they are read, and a signature sign-off. */
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative z-10 bg-surface py-24 md:py-36">
      <div className="shell grid items-center gap-14 md:grid-cols-12 md:gap-12 lg:gap-16">
        <Reveal variant="mask" className="md:col-span-5">
          <figure className="group relative mx-auto max-w-[28rem]">
            <span
              aria-hidden
              className="pointer-events-none absolute -left-3.5 -top-3.5 h-1/3 w-2/5 rounded-tl-[2rem] border-l border-t border-detail/50"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-3.5 -right-3.5 h-1/3 w-2/5 rounded-br-[2rem] border-b border-r border-detail/50"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-[linear-gradient(180deg,#f3f1ec_0%,#e3ddd1_100%)]">
              <div aria-hidden className="absolute left-1/2 top-[14%] size-[60%] -translate-x-1/2 rounded-full bg-white/70 blur-3xl" />
              <Image
                src={images.portrait.src}
                alt={images.portrait.alt}
                width={images.portrait.width}
                height={images.portrait.height}
                sizes="(min-width: 768px) 28rem, 90vw"
                className="relative z-10 mx-auto block h-full w-[98%] object-contain object-bottom transition-transform duration-[1200ms] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-[1.03]"
              />
            </div>
          </figure>
        </Reveal>

        <div className="md:col-span-7">
          <Reveal>
            <p className="t-eyebrow">{copy.eyebrow}</p>
          </Reveal>
          <SplitText id="about-title" text={copy.title} className="t-h2 mt-4 max-w-[20ch]" />
          <Reveal delay={160}>
            <div className="t-lead mt-7 max-w-[36rem] space-y-5 text-navy">
              {copy.paragraphs.map((paragraph) => (
                <ScrollHighlight key={paragraph} text={paragraph} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="name-trigger mt-11 flex w-fit items-center gap-6">
              {/* logo matches the full height of the three-line text block */}
              <Image
                src={images.logo.src}
                alt=""
                width={images.logo.width}
                height={images.logo.height}
                className="h-[5.3rem] w-auto shrink-0"
              />
              <span aria-hidden className="w-px self-stretch bg-navy/15" />
              <span className="leading-tight">
                <span className="name-fill block w-fit pr-[0.04em] text-lg font-bold tracking-[-0.02em]">{site.name}</span>
                <span className="mt-1 block text-[0.9375rem] text-muted">
                  {site.title}, {site.location.city}
                </span>
                <a
                  href={contact.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="group -mb-2 mt-0.5 inline-flex items-center gap-1.5 py-2 text-[0.9375rem] font-medium leading-none text-navy"
                >
                  <RollLabel>View Resume</RollLabel>
                  <ArrowRoll size={14} />
                </a>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
