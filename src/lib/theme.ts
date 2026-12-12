/**
 * Site design theme. `classic` is the default alabaster design; `glass` layers frosted panels over a
 * drifting brand-colour backdrop. The choice lives on `<html data-theme>` and in localStorage.
 */
export type SiteTheme = 'classic' | 'glass'

export const THEME_STORAGE_KEY = 'am-theme'
export const THEME_CHANGE_EVENT = 'site-theme:change'

/** Runs in <head> before the body paints, so a saved glass theme never flashes the classic one. */
export const THEME_BOOT_SCRIPT = `(function(){try{if(localStorage.getItem('${THEME_STORAGE_KEY}')==='glass')document.documentElement.setAttribute('data-theme','glass')}catch(e){}})()`

export function getTheme(): SiteTheme {
  return document.documentElement.dataset.theme === 'glass' ? 'glass' : 'classic'
}
