import { defineConfig } from 'astro/config'
import react from '@astrojs/react'

const previewHost = process.env.FIGMA_PUBLIC_URL
  ? new URL(process.env.FIGMA_PUBLIC_URL).hostname
  : 'app-pmwn2wstp3vh4qtuqizivv7kdv2niii4qvgb7yu2pw22vpjlbeaa.makeproxy-c.figma.site'

export default defineConfig({
  output: 'static',
  outDir: './out',
  trailingSlash: 'always',
  integrations: [react()],
  devToolbar: { enabled: false },
  server: { port: 3000, allowedHosts: process.env.FIGMA ? [previewHost] : [] },
})
