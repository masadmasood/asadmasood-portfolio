import { useCallback, useEffect, useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import ProjectSection from '@/components/ProjectSection'
import CaseStudyPage from '@/components/CaseStudyPage'
import Process from '@/components/Process'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Footer from '@/components/Footer'
import Faq from '@/components/Faq'
import { projects } from '@/data'

function readCaseSlug(): string | null {
  const match = window.location.pathname.match(/^\/work\/([^/]+)\/?$/)
  if (!match) return null
  return projects.some((p) => p.id === match[1]) ? match[1] : null
}

export default function App() {
  const [vccs, timesheet, worker] = projects
  const [caseSlug, setCaseSlug] = useState<string | null>(() => readCaseSlug())

  useEffect(() => {
    const onPopState = () => setCaseSlug(readCaseSlug())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const openCaseStudy = useCallback((slug: string) => {
    window.history.pushState(null, '', `/work/${slug}`)
    setCaseSlug(slug)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const navigateHome = useCallback(
    (sectionId?: string) => {
      if (sectionId === 'contact') {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        return
      }
      if (caseSlug) {
        window.history.pushState(null, '', sectionId && sectionId !== 'top' ? `/#${sectionId}` : '/')
        setCaseSlug(null)
        requestAnimationFrame(() => {
          if (sectionId && sectionId !== 'top') {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }
        })
        return
      }
      if (sectionId && sectionId !== 'top') {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    },
    [caseSlug],
  )

  const activeProject = caseSlug ? projects.find((p) => p.id === caseSlug) ?? null : null

  return (
    <>
      <Header onNavigateHome={navigateHome} />
      <main>
        {activeProject ? (
          <CaseStudyPage
            project={activeProject}
            onBackToWork={() => navigateHome('work')}
            onSelectProject={openCaseStudy}
          />
        ) : (
          <>
            <Hero />

            {/* Unified, continuous Selected Work showcase — one cohesive canvas, zero section breaks */}
            <section id="work" aria-labelledby="work-title" style={{ background: '#ebe7df' }}>
              <div className="shell pb-6 pt-16 md:pb-10 md:pt-24">
                <p className="t-eyebrow">Selected Work</p>
                <h2 id="work-title" className="t-h2 mt-4">
                  Selected Work
                </h2>
                <p className="t-lead mt-5 max-w-[38rem] text-slate">
                  Three production systems across AI guidance, enterprise approvals, and public-sector workforce
                  operations — built for real everyday use.
                </p>
              </div>

              <ProjectSection project={vccs} side="left" isFirst onOpenCaseStudy={openCaseStudy} />
              <ProjectSection project={timesheet} side="right" onOpenCaseStudy={openCaseStudy} />
              <ProjectSection project={worker} side="left" onOpenCaseStudy={openCaseStudy} />
            </section>

            <Process />
            <About />
            <Experience />
            <Faq />
          </>
        )}
      </main>
      <Footer onNavigateHome={navigateHome} />
    </>
  )
}
