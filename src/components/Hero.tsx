import portrait from '@/assets/portrait.webp'
import { EMAIL } from '@/data'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      <div className="shell grid items-end gap-y-16 pb-16 md:grid-cols-12 md:gap-x-8 md:pb-24">
        <div className="md:col-span-7 lg:col-span-7">
          <h1 className="t-display rise">
            I design and build digital products people actually use<span className="text-brass">.</span>
          </h1>
          <p className="t-lead rise mt-10 max-w-[34rem] text-slate [animation-delay:120ms]">
            I'm Asad Masood, a software engineer and full-stack developer. I take products from a rough idea to
            production, and I care as much about the hundredth use as the first impression.
          </p>
          <div className="rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 [animation-delay:200ms]">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex h-14 items-center rounded-full bg-navy px-8 font-medium text-cream transition-colors hover:bg-navy-deep"
            >
              Email Asad
            </a>
            <a href="#work" className="link-underline font-medium text-navy">
              See selected work
            </a>
          </div>
        </div>

        <div className="rise relative mx-auto w-full max-w-[22rem] md:col-span-5 md:max-w-none md:pl-6 lg:col-span-4 lg:col-start-9 lg:pl-0 [animation-delay:80ms]">
          <PortraitPill />
        </div>
      </div>

      <div className="shell">
        <dl className="grid gap-6 border-t border-line py-8 sm:grid-cols-3">
          {[
            ['Focus', 'Software engineering and full-stack development'],
            ['Based in', 'Gujranwala, Pakistan, working remotely'],
            ['Currently', 'Full Stack Engineer at Telzyx'],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="t-small text-muted">{k}</dt>
              <dd className="mt-1 font-medium text-navy">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

/** Navy capsule; the portrait sinks into its rounded base and rises past its top edge. */
function PortraitPill() {
  return (
    <figure className="relative mx-auto aspect-[10/16] w-full max-w-[25rem]">
      {/* capsule */}
      <div className="absolute inset-x-0 bottom-0 top-[30%] rounded-full bg-navy" />
      {/* fine brass outline, offset like a registration mark */}
      <div className="absolute inset-x-[-5%] bottom-[-3%] top-[27%] rounded-full border border-brass/50" />
      {/* portrait: clipped only at the rounded base */}
      <div className="absolute inset-x-0 bottom-0 top-0 overflow-hidden rounded-b-[999px]">
        <img
          src={portrait}
          alt="Asad Masood in a white shirt and black tie, arms crossed"
          className="absolute bottom-[-6%] left-[52%] w-[138%] max-w-none -translate-x-1/2"
        />
      </div>
      {/* the logo's full stop */}
      <span aria-hidden className="absolute bottom-[9%] right-[-7%] aspect-square w-[14%] rounded-full bg-brass" />
    </figure>
  )
}
