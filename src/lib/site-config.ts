import settings from '../../.figma/make/site.json'

/**
 * Publishing settings managed in Figma Make (Settings → Site). Read at build time so the
 * Make controls for indexing, title, description and language keep working with Next.js.
 */
type MakeSiteSettings = {
  title?: string
  description?: string
  language?: string
  robots?: { index?: boolean }
}

const make: MakeSiteSettings = settings

export const siteConfig = {
  /** Search engines may index the site unless indexing is switched off in Make. */
  indexable: make.robots?.index !== false,
  title: make.title,
  description: make.description,
  language: make.language?.replace(/[^a-zA-Z-]/g, '') || 'en',
} as const
