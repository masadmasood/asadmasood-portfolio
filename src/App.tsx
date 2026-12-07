import { useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProjectSection from '@/components/ProjectSection'
import CaseStudyModal from '@/components/CaseStudyModal'
import Process from '@/components/Process'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Faq from '@/components/Faq'
import { projects, type Project } from '@/data'

export default function App() {
  const [vccs, timesheet, worker] = projects
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  return (
    <>
      <Header />
      <main>
        <Hero />

        <section id="work" aria-labelledby="work-title" className="bg-surface pb-16 pt-20 md:pb-20 md:pt-24">
          <div className="shell">
            <p className="t-eyebrow">Selected Work</p>
            <h2 id="work-title" className="t-h2 mt-4">
              Selected Work
            </h2>
            <p className="t-lead mt-5 max-w-[38rem] text-slate">
              Three production systems across AI guidance, enterprise approvals, and public-sector workforce operations
              — built for real everyday use.
            </p>
          </div>
        </section>

        <ProjectSection project={vccs} side="left" bg="#edeae3" onOpenCaseStudy={setActiveProject} />
        <ProjectSection project={timesheet} side="right" bg="#1b2d4b" dark onOpenCaseStudy={setActiveProject} />
        <ProjectSection project={worker} side="left" bg="#e9e5dc" onOpenCaseStudy={setActiveProject} />

        <Process />
        <About />
        <Experience />
        <Education />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  )
}
