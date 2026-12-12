import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import 'lenis/dist/lenis.css'
import './globals.css'
import { images, site } from '@/data/site'
import { poppins, satoshi } from '@/lib/fonts'
import { siteConfig } from '@/lib/site-config'
import { absoluteUrl, defaultDescription, defaultTitle, structuredData } from '@/lib/seo'
import { INTRO_BOOT_SCRIPT } from '@/lib/brand-intro'
import { THEME_BOOT_SCRIPT } from '@/lib/theme'
import GlassBackdrop from '@/components/layout/glass-backdrop'
import BrandIntro from '@/components/layout/brand-intro'
import ServiceWorkerRegistration from '@/components/layout/service-worker-registration'
import SiteFooter from '@/components/layout/site-footer'
import SiteHeader from '@/components/layout/site-header'
import SkipLink from '@/components/layout/skip-link'
import SmoothScrollProvider from '@/components/layout/smooth-scroll-provider'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: `%s | ${site.name}` },
  description: defaultDescription,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: absoluteUrl('/') },
  robots: siteConfig.indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_US',
    url: absoluteUrl('/'),
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: images.socialPreview.src,
        width: images.socialPreview.width,
        height: images.socialPreview.height,
        alt: images.socialPreview.alt,
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: defaultTitle, description: defaultDescription, images: [images.socialPreview.src] },
  icons: { icon: '/icons/favicon.png', apple: '/icons/apple-touch-icon.png' },
  appleWebApp: { capable: true, title: site.name, statusBarStyle: 'default' },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: 'light',
}

// Without JavaScript, show everything that would otherwise animate in.
const NO_SCRIPT_CSS =
  '.reveal{opacity:1!important;transform:none!important;clip-path:none!important}.split-word{transform:none!important}.device-phone,.line-word{opacity:1!important;transform:none!important}.rise{animation:none!important}'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // the boot script sets data-intro on <html> before hydration
    <html lang={siteConfig.language} className={`${satoshi.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        {/* applies a saved theme and decides whether the brand intro plays, before first paint */}
        {/* the intro writes this logo from first paint, so fetch it before anything else */}
        <link rel="preload" as="image" href={images.logo.src} />
        <script dangerouslySetInnerHTML={{ __html: `${THEME_BOOT_SCRIPT};${INTRO_BOOT_SCRIPT}` }} />
      </head>
      <body>
        <SkipLink />
        <SmoothScrollProvider />
        <SiteHeader />
        <BrandIntro />
        <main id="main" tabIndex={-1} className="relative z-10 bg-canvas shadow-[0_60px_120px_-40px_rgb(10_17_31/0.5)] outline-none">
          <GlassBackdrop />
          {children}
        </main>
        <SiteFooter />
        <ServiceWorkerRegistration />
        <script
          type="application/ld+json"
          // static, build-time JSON (escaped so it can never close the script tag)
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()).replace(/</g, '\\u003c') }}
        />
        <noscript>
          <style>{NO_SCRIPT_CSS}</style>
        </noscript>
      </body>
    </html>
  )
}
