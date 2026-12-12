import type { ReactNode } from 'react'
import { images } from '@/data/site'
import { INTRO_BOOT_SCRIPT } from '@/lib/brand-intro-state'
import { structuredData } from '@/lib/seo'
import BrandIntro from '@/components/layout/brand-intro'
import SiteFooter from '@/components/layout/site-footer'
import SiteHeader from '@/components/layout/site-header'
import SkipLink from '@/components/layout/skip-link'
import SmoothScrollProvider from '@/components/layout/smooth-scroll-provider'

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <link rel="preload" as="image" href={images.logo.src} />
      <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT_SCRIPT }} />
      <SkipLink />
      <SmoothScrollProvider />
      <SiteHeader />
      <BrandIntro />
      <main id="main" tabIndex={-1} className="relative z-10 bg-canvas shadow-[0_60px_120px_-40px_rgb(10_17_31/0.5)] outline-none">
        {children}
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, '\\u003c') }} />
    </>
  )
}
