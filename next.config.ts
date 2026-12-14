import type { NextConfig } from 'next'

// Some Make sessions don't expose FIGMA_PUBLIC_URL. Limit the fallback to this project's preview.
const previewHost = process.env.FIGMA_PUBLIC_URL
  ? new URL(process.env.FIGMA_PUBLIC_URL).hostname
  : 'app-pmwn2wstp3vh4qtuqizivv7kdv2niii4qvgb7yu2pw22vpjlbeaa.makeproxy-c.figma.site'

const nextConfig: NextConfig = {
  ...(process.env.FIGMA && { allowedDevOrigins: [previewHost] }),
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
}

export default nextConfig
