'use client'

import { Printer } from 'lucide-react'
import { cn } from '@/lib/cn'

/** Opens the browser's print dialog (which also offers Save as PDF). */
export default function PrintButton({ label, className }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={cn(
        'inline-flex min-h-11 items-center gap-2 rounded-full border border-[#1c1c1c] bg-transparent px-5 text-[0.8125rem] font-semibold text-[#1c1c1c] transition-colors hover:bg-white',
        className,
      )}
    >
      <Printer size={16} strokeWidth={2} aria-hidden />
      {label}
    </button>
  )
}
