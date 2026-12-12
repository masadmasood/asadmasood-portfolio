import type { NavLink } from '@/types/content'

export const mainNavigation: NavLink[] = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
]

export const footerNavigation: NavLink[] = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
]

export const trackedSections = ['top', 'work', 'process', 'about', 'experience', 'faq'] as const

export const extraSectionLabels: Partial<Record<string, string>> = { faq: 'FAQ' }
