import localFont from 'next/font/local'

/** Satoshi, self-hosted (no third-party font request) and exposed as `--font-satoshi`. */
export const satoshi = localFont({
  src: [
    { path: '../../public/fonts/satoshi-400.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/satoshi-500.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/satoshi-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-satoshi',
  display: 'swap',
  fallback: ['ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
})

/**
 * Poppins, used only inside the Timesheet interface recreations (the product's own typeface).
 * Not preloaded: it is only needed once those mockups scroll into view.
 */
export const poppins = localFont({
  src: [
    { path: '../../public/fonts/poppins/poppins-400.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/poppins/poppins-500.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/poppins/poppins-600.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/poppins/poppins-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
  preload: false,
  fallback: ['ui-sans-serif', 'system-ui', 'sans-serif'],
})
