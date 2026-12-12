import type { ExternalLink, ImageAsset } from '@/types/content'

export const site = {
  name: 'Asad Masood',
  title: 'Software & Product Engineer',
  url: 'https://asadmasood.com',
  metadataTitle: 'asadmasood',
  description:
    'Explore Asad Masood’s portfolio, case studies, experience, and process to discover how his full-stack engineering and product design can help bring digital products to life.',
  indexable: false,
  language: 'en',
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
  email: 'contact@asadmasood.com',
  phone: '+92 330 4623227',
  phoneHref: 'tel:+923304623227',
  linkedin: 'https://www.linkedin.com/in/masadmasood/',
  github: 'https://github.com/masadmasood',
  whatsapp: 'https://wa.me/923304623227',
} as const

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
  portrait: { src: '/images/portrait.avif', width: 1236, height: 1311, alt: 'Portrait of Asad Masood' },
  socialPreview: { src: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Asad Masood, Software & Product Engineer' },
  logo: { src: '/logos/logo-navy.webp', width: 400, height: 341, alt: '' },
  logoLight: { src: '/logos/logo-light.webp', width: 400, height: 341, alt: '' },
} satisfies Record<string, ImageAsset>
