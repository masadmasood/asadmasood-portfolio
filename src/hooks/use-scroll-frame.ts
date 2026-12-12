'use client'

import { useEffect, useRef, type DependencyList } from 'react'
import { requestScrollFrame, subscribeToScroll } from '@/lib/scroll-ticker'

export function useScrollFrame(callback: () => void, deps: DependencyList = []): void {
  const callbackRef = useRef(callback)

  useEffect(() => {
    callbackRef.current = callback
  })

  useEffect(() => subscribeToScroll(() => callbackRef.current()), [])

  useEffect(() => {
    requestScrollFrame()
  }, deps)
}
