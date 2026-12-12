/* Offline support for the portfolio (static Next.js export).
 * - Page navigations: network first, falling back to the cached copy of that page, then the home page.
 * - Same-origin assets and web fonts: served from cache, refreshed in the background.
 * The page sends the URLs it has already loaded, so everything seen on the first visit
 * is available offline straight away. */
/* ======= Testing phase: offline caching is switched off =======
 * While ENABLED is false this worker removes itself and clears every cache it created, so each
 * deploy shows up immediately. Set it to true (and OFFLINE_CACHE_ENABLED in src/lib/caching.ts)
 * to turn offline support back on. */
const ENABLED = false

if (!ENABLED) {
  self.addEventListener('install', () => self.skipWaiting())
  self.addEventListener('activate', (event) => {
    event.waitUntil(
      caches
        .keys()
        .then((keys) => Promise.all(keys.map((key) => caches.delete(key))))
        .then(() => self.registration.unregister()),
    )
  })
} else {
  enableOfflineCache()
}

function enableOfflineCache() {
  const VERSION = 'am-v2'
  const SCOPE = self.registration.scope
  const SHELL = [SCOPE, `${SCOPE}manifest.webmanifest`, `${SCOPE}icons/icon-192.png`, `${SCOPE}icons/icon-512.png`, `${SCOPE}icons/favicon.png`]
  const FONT_HOSTS = ['api.fontshare.com', 'cdn.fontshare.com']

  self.addEventListener('install', (event) => {
    event.waitUntil(caches.open(VERSION).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()))
  })

  self.addEventListener('activate', (event) => {
    event.waitUntil(
      caches
        .keys()
        .then((keys) => Promise.all(keys.filter((key) => key !== VERSION).map((key) => caches.delete(key))))
        .then(() => self.clients.claim()),
    )
  })

  // URLs the page already loaded before the worker took control
  self.addEventListener('message', (event) => {
    if (event.data?.type !== 'CACHE_URLS' || !Array.isArray(event.data.urls)) return
    event.waitUntil(
      caches.open(VERSION).then((cache) =>
        Promise.all(event.data.urls.filter(cacheable).map((url) => cache.add(url).catch(() => undefined))),
      ),
    )
  })

  function cacheable(url) {
    try {
      const u = new URL(url)
      return (u.origin === self.location.origin && u.href.startsWith(SCOPE)) || FONT_HOSTS.includes(u.hostname)
    } catch {
      return false
    }
  }

  self.addEventListener('fetch', (event) => {
    const { request } = event
    if (request.method !== 'GET') return

    if (request.mode === 'navigate') {
      event.respondWith(
        fetch(request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone()
              caches.open(VERSION).then((cache) => cache.put(request, copy))
            }
            return response
          })
          .catch(() => caches.match(request).then((cached) => cached || caches.match(SCOPE))),
      )
      return
    }

    if (!cacheable(request.url)) return

    // stale-while-revalidate
    event.respondWith(
      caches.open(VERSION).then((cache) =>
        cache.match(request).then((cached) => {
          const network = fetch(request)
            .then((response) => {
              if (response.ok || response.type === 'opaque') cache.put(request, response.clone())
              return response
            })
            .catch(() => cached)
          return cached || network
        }),
      ),
    )
  })
}
