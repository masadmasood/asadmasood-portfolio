import type { NextConfig } from 'next'

/** Figma Make's preview proxy origin, allowed to load dev-only resources (HMR) inside Make. */
function figmaPreviewOrigins(): string[] {
  const url = process.env.FIGMA ? process.env.FIGMA_PUBLIC_URL : undefined
  if (!url) return []
  try {
    return [new URL(url).hostname]
  } catch {
    return []
  }
}

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS to `out/` for static hosting.
  output: 'export',
  // `/work/vccs/` → `work/vccs/index.html`, which every static host serves without rewrites.
  trailingSlash: true,
  // No image optimisation server in a static export; images are pre-sized WebP/PNG already.
  images: { unoptimized: true },
  reactStrictMode: true,
  allowedDevOrigins: figmaPreviewOrigins(),
}

export default nextConfig
