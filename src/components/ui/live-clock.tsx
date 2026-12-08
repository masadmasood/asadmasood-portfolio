'use client'

import { useEffect, useRef, useState } from 'react'
import { site } from '@/data/site'
import { useLocalTime } from '@/hooks/use-local-time'
import { cn } from '@/lib/cn'

// one fixed-height cell per character; digit faces fill the cell and are centred inside it
const CELL = 'inline-flex h-[1.25em] items-center justify-center'
const FACE = 'absolute inset-0 flex items-center justify-center'
const PLACEHOLDER = '0:00:00 PM'

/**
 * Live local time (hours, minutes, seconds). Each digit rolls into place like an odometer
 * when it changes. It owns its ticking state, so only the clock re-renders every second.
 */
export default function LiveClock({ className }: { className?: string }) {
  const time = useLocalTime(site.location.timeZone, true)

  if (!time) {
    // reserve the width until the client knows the time
    return (
      <span aria-hidden className={cn('invisible inline-flex items-center leading-none', className)}>
        {PLACEHOLDER}
      </span>
    )
  }

  return (
    <span aria-label={time} className={cn('inline-flex items-center leading-none', className)}>
      {time.split('').map((char, index) =>
        /\d/.test(char) ? (
          <RollDigit key={index} value={char} />
        ) : (
          <span key={index} aria-hidden className={cn(CELL, 'whitespace-pre')}>
            {char}
          </span>
        ),
      )}
    </span>
  )
}

function RollDigit({ value }: { value: string }) {
  const last = useRef(value)
  const [roll, setRoll] = useState({ from: value, to: value, count: 0 })

  useEffect(() => {
    if (value === last.current) return
    setRoll((previous) => ({ from: last.current, to: value, count: previous.count + 1 }))
    last.current = value
  }, [value])

  return (
    <span aria-hidden className={cn(CELL, 'relative w-[0.62em] overflow-hidden [perspective:200px]')}>
      {roll.count > 0 && (
        <span key={`out-${roll.count}`} className={cn('clock-out', FACE)}>
          {roll.from}
        </span>
      )}
      <span key={`in-${roll.count}`} className={cn(FACE, roll.count > 0 && 'clock-in')}>
        {roll.to}
      </span>
    </span>
  )
}
