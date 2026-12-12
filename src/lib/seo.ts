import type { Metadata } from 'next'
import { contact, images, site } from '@/data/site'
import { education } from '@/data/career'

export const siteOpenGraph = {
  type: 'website',
  siteName: site.name,
  locale: 'en_US',
  images: [{ url: images.socialPreview.src, width: images.socialPreview.width, height: images.socialPreview.height, alt: images.socialPreview.alt }],
} satisfies Metadata['openGraph']

export const siteTwitter = {
  card: 'summary_large_image',
  images: [{ url: images.socialPreview.src, alt: images.socialPreview.alt }],
} satisfies Metadata['twitter']

export function absoluteUrl(path = '/'): string {
  return new URL(path, site.url).toString()
}

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${site.name}`
  const url = absoluteUrl(path)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { ...siteOpenGraph, title: fullTitle, description, url },
    twitter: { ...siteTwitter, title: fullTitle, description },
  }
}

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
