export const INTRO_RELEASE_EVENT = 'brand-intro:release'

const INTRO_STORAGE_KEY = 'am-intro-seen'

export const INTRO_BOOT_SCRIPT = `(function(){var d=document.documentElement;try{var force=/[?&]intro\\b/.test(location.search);var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(force||(!reduce&&!sessionStorage.getItem('${INTRO_STORAGE_KEY}'))){d.setAttribute('data-intro','active');sessionStorage.setItem('${INTRO_STORAGE_KEY}','1');return}}catch(e){}d.setAttribute('data-intro','skip')})()`

function isIntroActive(): boolean {
  return typeof document !== 'undefined' && document.documentElement.dataset.intro === 'active'
}

export function whenIntroReleased(callback: () => void): () => void {
  if (!isIntroActive()) {
    callback()
    return () => {}
  }
  window.addEventListener(INTRO_RELEASE_EVENT, callback, { once: true })
  return () => window.removeEventListener(INTRO_RELEASE_EVENT, callback)
}
