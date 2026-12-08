'use client'

import { useEffect, useRef, type DependencyList } from 'react'
import { requestScrollFrame, subscribeToScroll } from '@/lib/scroll-ticker'

/**
 * Run `callback` on every scroll/resize frame (shared, rAF-batched listener) and once on
 * mount. Pass `deps` to re-run it when something other than the scroll position changes.
 */
export function useScrollFrame(callback: () => void, deps: DependencyList = []): void {
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  })

  useEffect(() => subscribeToScroll(() => callbackRef.current()), [])

  useEffect(() => {
    requestScrollFrame()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
