import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// Offline support / installable app. Production only, so development hot reload is never cached.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const base = import.meta.env.BASE_URL
    navigator.serviceWorker
      .register(`${base}sw.js`, { scope: base })
      .then(async (registration) => {
        await navigator.serviceWorker.ready
        // hand over what this first visit already loaded, so it is available offline right away
        const urls = performance.getEntriesByType('resource').map((entry) => entry.name)
        ;(registration.active ?? navigator.serviceWorker.controller)?.postMessage({ type: 'CACHE_URLS', urls: [...urls, location.href] })
      })
      .catch(() => {
        /* offline support is an enhancement; the site works without it */
      })
  })
}
