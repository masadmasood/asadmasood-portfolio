'use client'

import { useEffect } from 'react'
import { projects } from '@/data/projects'
import { routes } from '@/lib/routes'

/**
 * Registers the offline service worker in production builds only (development hot reload is
 * never cached), then hands it every page and asset this first visit loaded so the portfolio
 * works offline straight away.
 */
export default function ServiceWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return
    const register = async () => {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js', { scope: '/' })
        await navigator.serviceWorker.ready
        const loaded = performance.getEntriesByType('resource').map((entry) => entry.name)
        const pages = [routes.home, ...projects.map((project) => routes.project(project.slug))].map(
          (path) => new URL(path, location.origin).href,
        )
        ;(registration.active ?? navigator.serviceWorker.controller)?.postMessage({ type: 'CACHE_URLS', urls: [...loaded, ...pages] })
      } catch {
        // offline support is an enhancement; the site works without it
      }
    }
    if (document.readyState === 'complete') void register()
    else window.addEventListener('load', register, { once: true })
  }, [])

  return null
}
