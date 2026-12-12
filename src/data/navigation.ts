import type { NavLink } from '@/types/content'

/** Sections shown in the main navigation, in page order. */
export const mainNavigation: NavLink[] = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
]

/** Sections listed in the footer's Navigate column. */
export const footerNavigation: NavLink[] = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

/** Labels for tracked sections that have no main navigation link (shown in the mobile bar). */
export const extraSectionLabels: Partial<Record<string, string>> = { faq: 'FAQ', contact: 'Contact' }

/** Every section the scroll-spy tracks, including ones without a nav link. */
export const trackedSections = ['top', 'work', 'process', 'about', 'experience', 'faq', 'contact'] as const
