import portrait from '@/assets/portrait.webp'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-y border-line bg-surface py-24 md:py-36">
      <div className="shell grid items-center gap-14 md:grid-cols-12 md:gap-12 lg:gap-16">
        {/* Tall, straight, prominent editorial portrait */}
        <div className="md:col-span-5">
          <figure className="relative mx-auto max-w-[28rem]">
            <span
              aria-hidden
              className="pointer-events-none absolute -left-3.5 -top-3.5 h-1/3 w-2/5 rounded-tl-[2rem] border-l border-t border-bronze/60"
            />
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] outline outline-1 -outline-offset-1 outline-black/10"
              style={{ background: 'linear-gradient(180deg, #f3f1ec 0%, #e5e1d8 100%)' }}
            >
              <img
                src={portrait}
                alt="Portrait of Asad Masood"
                className="relative z-10 mx-auto block h-full w-[96%] object-contain object-bottom"
              />
            </div>
          </figure>
        </div>

        {/* Clean, restrained editorial narrative — zero tags, zero skill bars */}
        <div className="md:col-span-7">
          <p className="t-eyebrow">About Me</p>
          <h2 id="about-title" className="t-h2 mt-4 max-w-[20ch]">
            A product-focused engineer who enjoys design and engineering.
          </h2>
          <div className="t-lead mt-7 max-w-[36rem] space-y-5 text-slate">
            <p>
              I&apos;m Asad Masood, a software and product engineer focused on turning complex workflows into clear
              interfaces and dependable systems.
            </p>
            <p>
              Whether building an AI career platform solo from scratch, engineering multi-role ERP approval queues, or
              modernizing a live New York City workforce system in React, I take ownership across interface, architecture,
              and delivery — caring as much about how a product holds up on its hundredth use as its first impression.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
