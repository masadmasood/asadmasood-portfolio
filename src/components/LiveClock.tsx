import { useEffect, useRef, useState } from 'react'
import { useLocalTime } from '@/hooks'

/**
 * Live Pakistan time with hours, minutes and seconds. Each digit rolls into place like an
 * odometer when it changes. Owns its own ticking state, so only the clock re-renders.
 */
export default function LiveClock({ className = '' }: { className?: string }) {
  const time = useLocalTime('Asia/Karachi', true)
  return (
    <span aria-label={time} className={`inline-flex items-center leading-none ${className}`}>
      {time.split('').map((ch, i) =>
        /\d/.test(ch) ? (
          <RollDigit key={i} value={ch} />
        ) : (
          // every character sits in the same fixed-height box, so digits, colons and PM share one line
          <span key={i} aria-hidden className={`${CELL} whitespace-pre`}>
            {ch}
          </span>
        ),
      )}
    </span>
  )
}

// one fixed-height cell per character; digit faces fill the cell and are centred inside it
const CELL = 'inline-flex h-[1.25em] items-center justify-center'
const FACE = 'absolute inset-0 flex items-center justify-center'

function RollDigit({ value }: { value: string }) {
  const last = useRef(value)
  const [roll, setRoll] = useState({ from: value, to: value, n: 0 })

  useEffect(() => {
    if (value === last.current) return
    setRoll((r) => ({ from: last.current, to: value, n: r.n + 1 }))
    last.current = value
  }, [value])

  return (
    <span aria-hidden className={`${CELL} relative w-[0.62em] overflow-hidden [perspective:200px]`}>
      {roll.n > 0 && (
        <span key={`out-${roll.n}`} className={`clock-out ${FACE}`}>
          {roll.from}
        </span>
      )}
      <span key={`in-${roll.n}`} className={`${FACE} ${roll.n > 0 ? 'clock-in' : ''}`}>
        {roll.to}
      </span>
    </span>
  )
}
