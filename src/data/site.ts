import type { ExternalLink, ImageAsset } from '@/types/content'

/** Identity, contact details and site-wide configuration. */
export const site = {
  name: 'Asad Masood',
  title: 'Software & Product Engineer',
  url: 'https://asadmasood.com',
  tagline: 'I design and build digital products people actually use.',
  description:
    'I design and build digital products people actually use. Case studies, process, and experience in full-stack engineering and product design.',
  location: {
    city: 'Gujranwala',
    region: 'Punjab',
    country: 'Pakistan',
    countryCode: 'PK',
    timeZone: 'Asia/Karachi',
    timeZoneLabel: 'PKT',
  },
  currentEmployer: 'Telzyx SMC',
  availability: 'Open to freelance, contract & full-time roles',
  themeColor: '#faf9f7',
  copyrightYear: 2026,
} as const

export const contact = {
  email: 'muhammadasadmasood.work@gmail.com',
  linkedin: 'https://www.linkedin.com/in/masadmasood/',
  github: 'https://github.com/masadmasood',
  whatsapp: 'https://wa.me/923304623227',
  resume: 'https://asadmasood.com/resume',
} as const

/** Ready-made mailto links, so subjects are written once. */
export const mailto = {
  connect: `mailto:${contact.email}?subject=${encodeURIComponent("Let's Connect")}`,
  project: `mailto:${contact.email}?subject=${encodeURIComponent('Project Inquiry')}`,
  question: `mailto:${contact.email}?subject=${encodeURIComponent('Question')}`,
} as const

export const socialLinks: ExternalLink[] = [
  { label: 'LinkedIn', href: contact.linkedin },
  { label: 'GitHub', href: contact.github },
  { label: 'WhatsApp', href: contact.whatsapp },
]

export const images = {
  portrait: { src: '/images/portrait.webp', width: 1236, height: 1311, alt: 'Portrait of Asad Masood' },
  socialPreview: { src: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Asad Masood, Software & Product Engineer' },
  logo: { src: '/logos/logo-navy.png', width: 400, height: 341, alt: '' },
  logoLight: { src: '/logos/logo-light.png', width: 400, height: 341, alt: '' },
} satisfies Record<string, ImageAsset>
