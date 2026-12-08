import { useEffect, useRef, useState } from 'react'
import { useLocalTime } from '@/hooks'

/**
 * Live Pakistan time with hours, minutes and seconds. Each digit rolls into place like an
 * odometer when it changes. Owns its own ticking state, so only the clock re-renders.
 */
export default function LiveClock({ className = '' }: { className?: string }) {
  const time = useLocalTime('Asia/Karachi', true)
  return (
    <span aria-label={time} className={`inline-flex items-center ${className}`}>
      {time.split('').map((ch, i) =>
        /\d/.test(ch) ? (
          <RollDigit key={i} value={ch} />
        ) : (
          <span key={i} aria-hidden className="whitespace-pre">
            {ch}
          </span>
        ),
      )}
    </span>
  )
}

function RollDigit({ value }: { value: string }) {
  const last = useRef(value)
  const [roll, setRoll] = useState({ from: value, to: value, n: 0 })

  useEffect(() => {
    if (value === last.current) return
    setRoll((r) => ({ from: last.current, to: value, n: r.n + 1 }))
    last.current = value
  }, [value])

  return (
    <span aria-hidden className="relative inline-block w-[0.6em] overflow-hidden text-center [perspective:200px]">
      {/* invisible digit keeps the size */}
      <span className="invisible">0</span>
      {roll.n > 0 && (
        <span key={`out-${roll.n}`} className="clock-out absolute inset-0">
          {roll.from}
        </span>
      )}
      <span key={`in-${roll.n}`} className={`absolute inset-0 ${roll.n > 0 ? 'clock-in' : ''}`}>
        {roll.to}
      </span>
    </span>
  )
}
