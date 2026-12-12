'use client'

import { useSyncExternalStore } from 'react'
import { getTheme, THEME_CHANGE_EVENT, type SiteTheme } from '@/lib/theme'

function subscribe(onChange: () => void) {
  window.addEventListener(THEME_CHANGE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(THEME_CHANGE_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/** The active site theme, kept in sync across every toggle on the page. */
export function useSiteTheme(): SiteTheme {
  return useSyncExternalStore(subscribe, getTheme, () => 'classic')
}
