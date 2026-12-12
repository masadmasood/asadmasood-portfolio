import type { Metadata } from 'next'
import { routes } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'
import Resume from '@/components/sections/resume'

// reachable only through the View Resume links: kept out of search results and the sitemap
export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Resume',
    description: 'Resume of Asad Masood, Software & Product Engineer.',
    path: routes.resume,
  }),
  robots: { index: false, follow: false },
}

export default function ResumePage() {
  return <Resume />
}
