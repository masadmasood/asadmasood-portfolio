import logo from '@/assets/logo-navy.png'
import { EMAIL, GITHUB, LINKEDIN, projects } from '@/data'

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-cream pt-24 md:pt-32">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <img src={logo} alt="Asad Masood" className="h-14 w-auto" />
            <p className="t-lead mt-8 max-w-[24rem] text-navy">
              Software engineer and full-stack developer, designing and building products people actually use.
            </p>
          </div>

          <nav aria-label="Work" className="md:col-span-2 md:col-start-7">
            <h3 className="t-small text-muted">Work</h3>
            <ul className="mt-4 space-y-2">
              {projects.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} className="font-medium text-navy hover:text-brass">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Elsewhere" className="md:col-span-2">
            <h3 className="t-small text-muted">Elsewhere</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className="font-medium text-navy hover:text-brass">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={GITHUB} target="_blank" rel="noreferrer" className="font-medium text-navy hover:text-brass">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://asadmasood.com/resume" target="_blank" rel="noreferrer" className="font-medium text-navy hover:text-brass">
                  Resume
                </a>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h3 className="t-small text-muted">Contact</h3>
            <a href={`mailto:${EMAIL}`} className="mt-4 block break-all font-medium text-navy hover:text-brass">
              Email Asad
            </a>
            <p className="t-small mt-2">Gujranwala, Pakistan</p>
          </div>
        </div>
      </div>

      <div className="shell mt-24 md:mt-32">
        <p
          aria-hidden
          className="select-none whitespace-nowrap text-center font-bold leading-[0.8] tracking-[-0.06em] text-navy [font-stretch:78%] text-[clamp(4rem,17.2vw,15.5rem)]"
        >
          Asad Masood<span className="text-brass">.</span>
        </p>
      </div>

      <div className="shell mt-10 flex flex-col gap-3 border-t border-line py-8 t-small text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Asad Masood</p>
        <p>Designed and built by Asad</p>
        <a href="#top" className="link-underline text-navy">
          Back to top
        </a>
      </div>
    </footer>
  )
}
