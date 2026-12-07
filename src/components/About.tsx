import logoLight from '@/assets/logo-light.png'

const principles = [
  ['One owner, Figma to production', 'Fewer handoffs means fewer things lost between design, code and release.'],
  ['States before screens', 'If a record can be draft, submitted, approved or sent back, the interface reads from that one truth.'],
  ['Accessible by default', 'Keyboard paths, contrast and clear language are part of the build, not a later pass.'],
]

const tools = 'React, Next.js, TypeScript, Node.js, Express, FastAPI, MongoDB, MySQL, Tailwind CSS, TanStack, Vercel, Figma'

export default function About() {
  return (
    <section aria-labelledby="about-title" className="bg-paper py-28 md:py-44">
      <div className="shell grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <h2 id="about-title" className="t-h2 text-navy">
            About me
          </h2>
          <div className="mt-10 flex aspect-square w-40 items-center justify-center rounded-full bg-navy md:w-48">
            <img src={logoLight} alt="" className="w-[52%]" />
          </div>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          <p className="t-h3 text-navy">
            I like the unglamorous parts of software: approval chains, permissions, and tables with ten thousand rows.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-10">
            <p>
              Most of my work lives inside tools people use all day to get their jobs done. That taught me to care less
              about how a screen looks in a demo and more about how it behaves on the hundredth use.
            </p>
            <p>
              When I join an existing codebase, I read it before I rewrite it. At NYC OTI that meant reverse-engineering
              legacy patterns so my modules shipped from the first sprint.
            </p>
          </div>

          <ul className="mt-16 border-t border-line">
            {principles.map(([title, body]) => (
              <li key={title} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[16rem_1fr] sm:gap-8">
                <span className="font-semibold text-navy">{title}</span>
                <span className="t-small">{body}</span>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold text-navy">Tools I reach for</h3>
              <p className="t-small mt-3">{tools}</p>
            </div>
            <div className="rounded-2xl border border-dashed border-brass/70 p-5">
              <h3 className="font-semibold text-navy">Outside of code</h3>
              <p className="t-small mt-3 text-muted">
                Placeholder: add two or three real interests here, such as what Asad reads, makes or plays when he is not
                building.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
