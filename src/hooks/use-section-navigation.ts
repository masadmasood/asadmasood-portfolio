import { useCallback, type MouseEvent } from 'react'
import type { SectionId } from '@/types/content'
import { routes } from '@/lib/routes'
import { scrollToTarget } from '@/lib/smooth-scroll'

export function useSectionNavigation() {
  const navigateToSection = useCallback((event: MouseEvent<HTMLAnchorElement>, id: SectionId, beforeScroll?: () => void) => {
    if (
      window.location.pathname !== routes.home ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return

    event.preventDefault()
    beforeScroll?.()
    const href = routes.section(id)
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== href) window.history.pushState(null, '', href)
    scrollToTarget(id === 'top' ? 0 : id)
  }, [])

  return { navigateToSection }
}
