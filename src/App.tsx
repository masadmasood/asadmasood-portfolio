import { useCallback, useEffect, useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import WorkShowcase from '@/components/WorkShowcase'
import CaseStudyPage from '@/components/CaseStudyPage'
import Process from '@/components/Process'
import About from '@/components/About'
import CapabilityBand from '@/components/CapabilityBand'
import Experience from '@/components/Experience'
import Footer from '@/components/Footer'
import Faq from '@/components/Faq'
import { projects } from '@/data'
import { scrollToTarget, startSmoothScroll } from '@/lib/smoothScroll'

function readCaseSlug(): string | null {
  const match = window.location.pathname.match(/^\/work\/([^/]+)\/?$/)
  if (!match) return null
  return projects.some((p) => p.id === match[1]) ? match[1] : null
}

export default function App() {
  const [caseSlug, setCaseSlug] = useState<string | null>(() => readCaseSlug())

  useEffect(() => {
    const onPopState = () => setCaseSlug(readCaseSlug())
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])


  useEffect(() => startSmoothScroll(), [])

  const openCaseStudy = useCallback((slug: string) => {
    window.history.pushState(null, '', `/work/${slug}`)
    setCaseSlug(slug)
    scrollToTarget(0, true)
  }, [])

  const navigateHome = useCallback(
    (sectionId?: string) => {
      const target = sectionId && sectionId !== 'top' ? sectionId : 0
      if (caseSlug && sectionId !== 'contact') {
        window.history.pushState(null, '', typeof target === 'string' ? `/#${target}` : '/')
        setCaseSlug(null)
        // wait for the homepage to render before scrolling
        requestAnimationFrame(() => requestAnimationFrame(() => scrollToTarget(target)))
        return
      }
      scrollToTarget(target)
    },
    [caseSlug],
  )

  const activeProject = caseSlug ? projects.find((p) => p.id === caseSlug) ?? null : null

  return (
    <>
      <Header onNavigateHome={navigateHome} isCaseStudy={!!activeProject} />
      <main className="relative z-10 bg-canvas shadow-[0_60px_120px_-40px_rgb(10_17_31/0.5)]">
        {activeProject ? (
          <CaseStudyPage
            project={activeProject}
            onBackToWork={() => navigateHome('work')}
            onSelectProject={openCaseStudy}
          />
        ) : (
          <>
            <Hero />
            <WorkShowcase onOpenCaseStudy={openCaseStudy} />
            <CapabilityBand />
            <Process />
            <About />
            <Experience />
            <Faq />
          </>
        )}
      </main>
      <Footer onNavigateHome={navigateHome} onOpenCaseStudy={openCaseStudy} />
    </>
  )
}
