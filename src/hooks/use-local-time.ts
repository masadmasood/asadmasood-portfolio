'use client'

import { useEffect, useState } from 'react'

function formatTime(timeZone: string, withSeconds: boolean): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    ...(withSeconds ? { second: '2-digit' } : {}),
    timeZone,
  }).format(new Date())
}

export function useLocalTime(timeZone: string, withSeconds = false): string | null {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const tick = () => setTime(formatTime(timeZone, withSeconds))
    tick()
    const id = window.setInterval(tick, withSeconds ? 1000 : 30_000)
    return () => window.clearInterval(id)
  }, [timeZone, withSeconds])

  return time
}
