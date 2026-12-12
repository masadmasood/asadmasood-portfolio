import type { ReactNode } from 'react'
import BrandIntro from '@/components/layout/brand-intro'
import ServiceWorkerRegistration from '@/components/layout/service-worker-registration'
import SiteFooter from '@/components/layout/site-footer'
import SiteHeader from '@/components/layout/site-header'
import SkipLink from '@/components/layout/skip-link'
import SmoothScrollProvider from '@/components/layout/smooth-scroll-provider'

/** Site wrapper for every page in the (site) route group: header, brand intro, main and the sticky footer. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <SmoothScrollProvider />
      <SiteHeader />
      <BrandIntro />
      <main id="main" tabIndex={-1} className="relative z-10 bg-canvas shadow-[0_60px_120px_-40px_rgb(10_17_31/0.5)] outline-none">
        {children}
      </main>
      <SiteFooter />
      <ServiceWorkerRegistration />
    </>
  )
}
