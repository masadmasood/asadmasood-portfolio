import type { Metadata } from 'next'
import { resume } from '@/data/resume'
import { routes } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'
import Resume from './resume'

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Resume',
    description: `Resume of ${resume.name}, ${resume.title}.`,
    path: routes.resume,
  }),
  robots: { index: false, follow: false },
}

export default function ResumePage() {
  return <Resume />
}
