/**
 * Brand intro state, shared between the boot script, the intro overlay and the reveal hooks.
 * `<html data-intro>` is `active` while the mark is on screen, `leaving` while it flies into the
 * navbar, and `done` / `skip` afterwards. It is set by an inline script before first paint.
 */
export const INTRO_RELEASE_EVENT = 'brand-intro:release'

const STORAGE_KEY = 'am-intro-seen'

/**
 * Runs in <head> before the body paints: plays the intro once per browser session (or whenever
 * the URL contains `?intro`), never for visitors who prefer reduced motion.
 */
export const INTRO_BOOT_SCRIPT = `(function(){var d=document.documentElement;try{var force=/[?&]intro\\b/.test(location.search);var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(force||(!reduce&&!sessionStorage.getItem('${STORAGE_KEY}'))){d.setAttribute('data-intro','active');sessionStorage.setItem('${STORAGE_KEY}','1');return}}catch(e){}d.setAttribute('data-intro','skip')})()`

export function isIntroActive(): boolean {
  return typeof document !== 'undefined' && document.documentElement.dataset.intro === 'active'
}

/** Calls `callback` once the intro has released the page (immediately if there is no intro). */
export function whenIntroReleased(callback: () => void): () => void {
  if (!isIntroActive()) {
    callback()
    return () => {}
  }
  window.addEventListener(INTRO_RELEASE_EVENT, callback, { once: true })
  return () => window.removeEventListener(INTRO_RELEASE_EVENT, callback)
}
