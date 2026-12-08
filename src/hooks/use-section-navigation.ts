'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useCallback } from 'react'
import type { SectionId } from '@/types/content'
import { scrollToTarget } from '@/lib/smooth-scroll'

/**
 * Navigate to a homepage section from anywhere: smooth-scrolls when already on the home
 * page, otherwise routes to `/#section` (the home page scrolls to the hash on arrival).
 */
export function useSectionNavigation() {
  const pathname = usePathname()
  const router = useRouter()
  const onHome = pathname === '/'

  const navigateToSection = useCallback(
    (id: SectionId) => {
      if (onHome) {
        scrollToTarget(id === 'top' ? 0 : id)
        return
      }
      router.push(id === 'top' ? '/' : `/#${id}`)
    },
    [onHome, router],
  )

  return { navigateToSection, onHome }
}
