import type { Metadata } from 'next'
import { routes } from '@/lib/routes'
import Image from 'next/image'
import Link from 'next/link'
import { images, site } from '@/data/site'
import ButtonLink from '@/components/ui/button-link'

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false },
}

export default function NotFound() {
  return (
    // outside the (site) group, so it carries its own way home instead of the site wrapper
    <main className="flex min-h-svh flex-col bg-canvas">
      <div className="wrapper pt-6">
        <Link href={routes.home} aria-label={`${site.name}, home`} className="inline-flex py-2">
          <Image src={images.logo.src} alt="" width={images.logo.width} height={images.logo.height} className="h-9 w-auto md:h-10" />
        </Link>
      </div>
      <section aria-labelledby="not-found-title" className="flex flex-1 items-center pb-24 pt-16">
      <div className="wrapper">
        <p className="eyebrow">Error 404</p>
        <h1 id="not-found-title" className="t-display mt-6 max-w-[14ch]">
          This page doesn&apos;t exist.
        </h1>
        <p className="t-lead mt-6 max-w-[32rem] text-slate">
          The link may be outdated, or the address mistyped. The work and case studies are one click away.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3.5">
          <ButtonLink href={routes.home} arrow="left">
            Back to Home
          </ButtonLink>
          <ButtonLink href={routes.section('work')} variant="outline">
            See Selected Work
          </ButtonLink>
        </div>
      </div>
      </section>
    </main>
  )
}
