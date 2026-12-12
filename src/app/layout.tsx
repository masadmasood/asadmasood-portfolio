import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import 'lenis/dist/lenis.css'
import './globals.css'
import { site } from '@/data/site'
import { absoluteUrl, siteOpenGraph, siteTwitter } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.metadataTitle, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: absoluteUrl('/') },
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    ...siteOpenGraph,
    url: absoluteUrl('/'),
    title: site.metadataTitle,
    description: site.description,
  },
  twitter: { ...siteTwitter, title: site.metadataTitle, description: site.description },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon', sizes: '16x16 32x32 48x48' },
      { url: '/icons/favicon.png', type: 'image/png', sizes: '96x96' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
  appleWebApp: { capable: true, title: site.name, statusBarStyle: 'default' },
  formatDetection: { telephone: false },
}

const SATOSHI_WEIGHTS = [400, 500, 700] as const

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: 'light',
}

const NO_SCRIPT_CSS =
  '.reveal{opacity:1!important;transform:none!important;clip-path:none!important}.split-word{transform:none!important}.device-phone,.line-word{opacity:1!important;transform:none!important}.rise{animation:none!important}'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={site.language} suppressHydrationWarning>
      <body>
        {SATOSHI_WEIGHTS.map((weight) => (
          <link key={weight} rel="preload" href={`/fonts/satoshi-${weight}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        {children}
        <noscript>
          <style>{NO_SCRIPT_CSS}</style>
        </noscript>
      </body>
    </html>
  )
}
