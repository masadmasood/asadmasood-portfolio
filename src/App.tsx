import { useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProjectSection from '@/components/ProjectSection'
import CaseStudyModal from '@/components/CaseStudyModal'
import Process from '@/components/Process'
import About from '@/components/About'
import Experience from '@/components/Experience'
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

        {/* Unified, continuous Selected Work showcase — one cohesive canvas, zero section breaks */}
        <section id="work" aria-labelledby="work-title" style={{ background: '#ebe7df' }}>
          <div className="shell pb-6 pt-16 md:pb-10 md:pt-24">
            <p className="t-eyebrow">Selected Work</p>
            <h2 id="work-title" className="t-h2 mt-4">
              Selected Work
            </h2>
            <p className="t-lead mt-5 max-w-[38rem] text-slate">
              Three production systems across AI guidance, enterprise approvals, and public-sector workforce operations
              — built for real everyday use.
            </p>
          </div>

          <ProjectSection project={vccs} side="left" isFirst onOpenCaseStudy={setActiveProject} />
          <ProjectSection project={timesheet} side="right" onOpenCaseStudy={setActiveProject} />
          <ProjectSection project={worker} side="left" onOpenCaseStudy={setActiveProject} />
        </section>

        <Process />
        <About />
        <Experience />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <CaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
    </>
  )
}
