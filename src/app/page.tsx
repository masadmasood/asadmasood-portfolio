import Contact from '@/components/sections/contact'
import About from '@/components/sections/about'
import Experience from '@/components/sections/experience'
import Faq from '@/components/sections/faq'
import Hero from '@/components/sections/hero'
import Process from '@/components/sections/process'
import WorkShowcase from '@/components/sections/work-showcase'

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkShowcase />
      <Process />
      <About />
      <Experience />
      <Faq />
      <Contact />
    </>
  )
}
