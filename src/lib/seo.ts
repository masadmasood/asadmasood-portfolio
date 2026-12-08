import type { Metadata } from 'next'
import { contact, images, site } from '@/data/site'
import { education } from '@/data/career'
import { siteConfig } from '@/lib/site-config'

/** Absolute URL on the production domain. */
export function absoluteUrl(path = '/'): string {
  return new URL(path, site.url).toString()
}

export const defaultTitle = siteConfig.title || `${site.name} | ${site.title}`
export const defaultDescription = siteConfig.description || site.description

/** Metadata for an individual page, layered on top of the root layout defaults. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  // the layout's title template adds the name to <title>; social cards need the full title spelled out
  const fullTitle = `${title} | ${site.name}`
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { title: fullTitle, description, url: absoluteUrl(path) },
    twitter: { title: fullTitle, description },
  }
}

/** schema.org graph describing the person and the website. */
export function structuredData() {
  const personId = absoluteUrl('/#person')
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: site.name,
        jobTitle: site.title,
        url: absoluteUrl('/'),
        image: absoluteUrl(images.socialPreview.src),
        email: `mailto:${contact.email}`,
        address: {
          '@type': 'PostalAddress',
          addressLocality: site.location.city,
          addressRegion: site.location.region,
          addressCountry: site.location.countryCode,
        },
        worksFor: { '@type': 'Organization', name: site.currentEmployer },
        alumniOf: education
          .filter((item) => item.school.includes('University'))
          .map((item) => ({ '@type': 'CollegeOrUniversity', name: item.school.split(',')[0] })),
        knowsAbout: ['React', 'Next.js', 'Node.js', 'FastAPI', 'TypeScript', 'Product Design', 'Full-Stack Engineering'],
        sameAs: [contact.linkedin, contact.github],
      },
      {
        '@type': 'WebSite',
        '@id': absoluteUrl('/#website'),
        url: absoluteUrl('/'),
        name: site.name,
        author: { '@id': personId },
      },
    ],
  }
}
