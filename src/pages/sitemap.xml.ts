import { projects } from '@/data/projects'
import { routes } from '@/lib/routes'
import { absoluteUrl } from '@/lib/seo'

export function GET() {
  const pages = [routes.home, ...projects.map(({ slug }) => routes.project(slug))]
  const urls = pages.map((path) => {
    const home = path === routes.home
    return `<url><loc>${absoluteUrl(path)}</loc><changefreq>${home ? 'monthly' : 'yearly'}</changefreq><priority>${home ? 1 : 0.8}</priority></url>`
  })
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('\n')}</urlset>`,
    {
      headers: { 'Content-Type': 'application/xml' },
    },
  )
}
