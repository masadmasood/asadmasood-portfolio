import { useCallback, useEffect, useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import WorkShowcase from '@/components/WorkShowcase'
import BackToTop from '@/components/BackToTop'
import CaseStudyPage from '@/components/CaseStudyPage'
import Process from '@/components/Process'
import About from '@/components/About'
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

  // Water ripple on every button press, originating from the pointer.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const onDown = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        '.btn-primary, .btn-outline, .btn-light, .btn-outline-light',
      )
      if (!el) return
      const r = el.getBoundingClientRect()
      const size = Math.max(r.width, r.height) * 2.2
      const dot = document.createElement('span')
      dot.className = 'ripple'
      dot.style.width = dot.style.height = `${size}px`
      dot.style.left = `${e.clientX - r.left - size / 2}px`
      dot.style.top = `${e.clientY - r.top - size / 2}px`
      el.appendChild(dot)
      dot.addEventListener('animationend', () => dot.remove(), { once: true })
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [])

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

            <WorkShowcase onOpenCaseStudy={openCaseStudy} />

            <Process />
            <About />
            <Experience />
            <Faq />
          </>
        )}
      </main>
      <Footer onNavigateHome={navigateHome} onOpenCaseStudy={openCaseStudy} />
      <BackToTop />
    </>
  )
}
