'use client'

import { Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { contact } from '@/data/site'
import { cn } from '@/lib/cn'

const CONFIRMATION_MS = 2200
const ROLL = 'block transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]'

/** Copies the email address and confirms with a drawn green check and "Copied". */
export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), CONFIRMATION_MS)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <button
      type="button"
      onClick={copyEmail}
      className={cn(
        'btn-outline-light group',
        copied && 'border-emerald-400/60 text-emerald-400 hover:border-emerald-400/60 hover:bg-transparent hover:text-emerald-400',
      )}
    >
      <span className="relative inline-flex size-[18px] items-center justify-center" aria-hidden>
        {/* green outlined check: the ring and tick draw themselves in */}
        <svg
          viewBox="0 0 20 20"
          className={cn(
            'absolute size-[18px] transition-[opacity,transform,translate,scale,rotate] duration-300 ease-out',
            copied ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
          )}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle
            key={copied ? 'ring-on' : 'ring-off'}
            cx="10"
            cy="10"
            r="8.6"
            pathLength={1}
            className={copied ? 'draw-ring' : undefined}
          />
          <path
            key={copied ? 'tick-on' : 'tick-off'}
            d="M6.4 10.3l2.4 2.4 4.8-5"
            pathLength={1}
            className={copied ? 'draw-tick' : undefined}
          />
        </svg>
        <Copy
          size={16}
          strokeWidth={1.85}
          className={cn(
            'transition-[opacity,transform,translate,scale,rotate] duration-300 ease-out',
            copied ? 'scale-75 opacity-0' : 'scale-100 opacity-100',
          )}
        />
      </span>
      <span aria-live="polite" className="relative block h-[1.3em] overflow-hidden leading-[1.3]">
        <span className={cn(ROLL, copied && '-translate-y-full')}>Copy Email</span>
        <span className={cn(ROLL, 'absolute inset-x-0 top-full', copied && '-translate-y-full')}>Copied</span>
      </span>
    </button>
  )
}
