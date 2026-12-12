'use client'

import type { MouseEvent } from 'react'
import { useSiteTheme } from '@/hooks/use-site-theme'
import { setTheme } from '@/lib/theme-transition'
import { cn } from '@/lib/cn'

type Props = { className?: string; size?: 'sm' | 'md' }

/**
 * Switches between the classic design and the glass design. The icon is two overlapping panes:
 * a solid one behind and a frosted one in front, which fills in while glass mode is on.
 */
export default function ThemeToggle({ className, size = 'md' }: Props) {
  const glass = useSiteTheme() === 'glass'
  const label = glass ? 'Switch to classic design' : 'Switch to glass design'

  const onClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    setTheme(glass ? 'classic' : 'glass', { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={glass}
      aria-label={label}
      className={cn(
        'theme-toggle group relative grid shrink-0 place-items-center rounded-full',
        size === 'sm' ? 'size-9' : 'size-11',
        className,
      )}
    >
      <span aria-hidden className="theme-toggle-ring" />
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="theme-toggle-icon relative size-[18px]"
        fill="none"
        strokeWidth="1.7"
        strokeLinejoin="round"
      >
        <rect x="3.5" y="3.5" width="11" height="11" rx="3" className="theme-toggle-back" stroke="currentColor" />
        <rect x="9.5" y="9.5" width="11" height="11" rx="3" className="theme-toggle-front" stroke="currentColor" />
        <path d="M12.5 13.2c.4-.9 1.2-1.5 2.2-1.6" className="theme-toggle-shine" stroke="currentColor" strokeLinecap="round" />
      </svg>
      {/* light tooltip below the button, hover-capable devices only */}
      <span
        aria-hidden
        className="glass-tooltip pointer-events-none absolute left-1/2 top-full z-10 mt-3 -translate-x-1/2 -translate-y-1 scale-95 whitespace-nowrap rounded-lg bg-white px-3 py-2 text-[0.75rem] font-semibold leading-none text-navy opacity-0 shadow-[0_0_0_1px_rgb(22_34_56/0.1),0_12px_28px_-10px_rgb(22_34_56/0.45)] transition-[opacity,translate,scale] duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-hover:delay-100 group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100"
      >
        {glass ? 'Classic design' : 'Glass design'}
      </span>
    </button>
  )
}
