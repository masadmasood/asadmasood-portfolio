import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProjectSection from '@/components/ProjectSection'
import Process from '@/components/Process'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Faq from '@/components/Faq'
import { projects } from '@/data'

export default function App() {
  const [vccs, timesheet, worker] = projects
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section id="work" aria-labelledby="work-title" className="bg-porcelain pb-20 pt-20 md:pb-28 md:pt-28">
          <div className="shell">
            <h2 id="work-title" className="t-h2">
              Selected work
            </h2>
            <p className="t-lead mt-6 max-w-[36rem]">
              Three products, three kinds of ownership: one built alone, one led end to end, one rebuilt while it stayed live.
            </p>
          </div>
        </section>

        <ProjectSection project={vccs} side="left" bg="#e1e9f4" />
        <ProjectSection project={timesheet} side="right" bg="#1b2d4b" dark />
        <ProjectSection project={worker} side="left" bg="#e3ebf3" />

        <Process />
        <About />
        <Experience />
        <Education />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
