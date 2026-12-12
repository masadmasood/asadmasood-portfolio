/**
 * Offline caching switch. Off during the testing phase so every deploy is visible immediately:
 * any service worker installed by an earlier version is unregistered and its caches cleared.
 * Turn back on (together with ENABLED in public/sw.js) once the site is final.
 */
export const OFFLINE_CACHE_ENABLED = false
