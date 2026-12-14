import { site } from '@/data/site'
import { absoluteUrl } from '@/lib/seo'

export function GET() {
  const policy = site.indexable ? `Allow: /\nSitemap: ${absoluteUrl('/sitemap.xml')}` : 'Disallow: /'
  return new Response(`User-agent: *\n${policy}\n`, { headers: { 'Content-Type': 'text/plain' } })
}
