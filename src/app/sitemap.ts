import type { MetadataRoute } from 'next'
import { projects } from '@/data/projects'
import { routes } from '@/lib/routes'
import { absoluteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absoluteUrl(routes.home), changeFrequency: 'monthly', priority: 1 },
    ...projects.map((project) => ({ url: absoluteUrl(routes.project(project.slug)), changeFrequency: 'yearly' as const, priority: 0.8 })),
  ]
}
