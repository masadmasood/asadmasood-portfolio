import { site } from '@/data/site'

export function GET() {
  return Response.json(
    {
      name: `${site.name} — ${site.title}`,
      short_name: site.name,
      description: `Portfolio of ${site.name}: case studies, process, and experience in full-stack engineering and product design.`,
      id: '/',
      start_url: '/',
      scope: '/',
      display: 'standalone',
      orientation: 'portrait-primary',
      background_color: site.themeColor,
      theme_color: site.themeColor,
      lang: 'en',
      categories: ['portfolio', 'business', 'productivity'],
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    { headers: { 'Content-Type': 'application/manifest+json' } },
  )
}
