import { useCallback, useEffect, useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import WorkShowcase from '@/components/WorkShowcase'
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

  // per-page title, description and canonical URL (read by search engines that render JS)
  useEffect(() => {
    const title = activeProject
      ? `${activeProject.name}: ${activeProject.fullName} | Asad Masood`
      : 'Asad Masood | Software & Product Engineer'
    const description = activeProject
      ? `${activeProject.statement} Case study by Asad Masood.`
      : 'I design and build digital products people actually use. Case studies, process, and experience in full-stack engineering and product design.'
    const path = activeProject ? `work/${activeProject.id}` : ''
    document.title = title
    const setMeta = (selector: string, attr: 'content' | 'href', value: string) =>
      document.head.querySelector(selector)?.setAttribute(attr, value)
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', `https://asadmasood.com/${path}`)
    setMeta('link[rel="canonical"]', 'href', `https://asadmasood.com/${path}`)
  }, [activeProject])

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-navy px-5 py-3 text-sm font-medium text-white shadow-lg transition-transform duration-200 focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <Header onNavigateHome={navigateHome} isCaseStudy={!!activeProject} />
      <main id="main" tabIndex={-1} className="relative z-10 bg-canvas shadow-[0_60px_120px_-40px_rgb(10_17_31/0.5)] outline-none">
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
    </>
  )
}
