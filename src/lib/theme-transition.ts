import { flushSync } from 'react-dom'
import { THEME_CHANGE_EVENT, THEME_STORAGE_KEY, type SiteTheme } from './theme'

const REVEAL_MS = 950

/**
 * Switches theme. Where View Transitions are supported, the new design spreads out in a circle from
 * `origin` (the toggle); elsewhere colours cross-fade. Reduced motion switches instantly.
 */
export function setTheme(theme: SiteTheme, origin?: { x: number; y: number }): void {
  const root = document.documentElement
  const apply = () => {
    if (theme === 'glass') root.dataset.theme = 'glass'
    else delete root.dataset.theme
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // storage unavailable (private mode): the theme still applies for this visit
    }
    // update every toggle synchronously so the transition captures the final state
    flushSync(() => window.dispatchEvent(new Event(THEME_CHANGE_EVENT)))
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply()
    return
  }

  if (typeof document.startViewTransition !== 'function') {
    root.classList.add('theme-fading')
    apply()
    window.setTimeout(() => root.classList.remove('theme-fading'), 700)
    return
  }

  const x = origin?.x ?? window.innerWidth / 2
  const y = origin?.y ?? 0
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  root.classList.add('theme-transition')
  const transition = document.startViewTransition(apply)
  void transition.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: REVEAL_MS, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
    )
  })
  void transition.finished.finally(() => root.classList.remove('theme-transition'))
}
