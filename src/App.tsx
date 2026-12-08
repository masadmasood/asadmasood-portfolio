import { useCallback, useEffect, useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import WorkShowcase from '@/components/WorkShowcase'
import Intro from '@/components/Intro'
import CaseStudyPage from '@/components/CaseStudyPage'
import Process from '@/components/Process'
import About from '@/components/About'
import Pinned from '@/components/Pinned'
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

  // First-visit intro curtain (skipped for reduced motion and repeat visits in a session).
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem('am-intro')
    } catch {
      return false
    }
  })
  const [heroReady, setHeroReady] = useState(!showIntro)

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
      {showIntro && (
        <Intro
          onReveal={() => setHeroReady(true)}
          onDone={() => {
            sessionStorage.setItem('am-intro', '1')
            setShowIntro(false)
          }}
        />
      )}
      <main className="relative z-10 bg-canvas shadow-[0_60px_120px_-40px_rgb(10_17_31/0.5)]">
        {activeProject ? (
          <CaseStudyPage
            project={activeProject}
            onBackToWork={() => navigateHome('work')}
            onSelectProject={openCaseStudy}
          />
        ) : (
          <>
            <Pinned>
              <Hero ready={heroReady} />
            </Pinned>
            <WorkShowcase onOpenCaseStudy={openCaseStudy} />

            <Pinned>
              <Process />
            </Pinned>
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
