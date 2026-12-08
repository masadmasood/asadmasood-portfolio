import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site-config'
import { absoluteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

/** Follows the indexing switch in Figma Make site settings. */
export default function robots(): MetadataRoute.Robots {
  if (!siteConfig.indexable) return { rules: { userAgent: '*', disallow: '/' } }
  return { rules: { userAgent: '*', allow: '/' }, sitemap: absoluteUrl('/sitemap.xml') }
}
