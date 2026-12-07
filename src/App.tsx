import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProjectSection from '@/components/ProjectSection'
import Process from '@/components/Process'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import { projects } from '@/data'

export default function App() {
  const [vccs, timesheet, worker] = projects
  return (
    <>
      <Header />
      <main>
        <Hero />

        <section id="work" aria-labelledby="work-title" className="bg-cream pb-20 pt-28 md:pb-28 md:pt-40">
          <div className="shell grid gap-6 md:grid-cols-12 md:gap-8">
            <h2 id="work-title" className="t-h2 text-navy md:col-span-6">
              Selected work
            </h2>
            <p className="t-lead max-w-[30rem] md:col-span-5 md:col-start-8 md:self-end">
              Three products, three kinds of ownership: one built alone, one led end to end, one rebuilt while it stayed live.
            </p>
          </div>
        </section>

        <ProjectSection project={vccs} layout="right" bg="#e3daca" />
        <ProjectSection project={timesheet} layout="full" bg="#1b2d4b" dark />
        <ProjectSection project={worker} layout="left" bg="#dbd6ce" />

        <Process />
        <About />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
