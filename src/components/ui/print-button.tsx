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
        'inline-flex items-center gap-2 rounded-full bg-[#1c1c1c] px-4 py-2 text-[0.75rem] font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-black active:scale-[0.97]',
        className,
      )}
    >
      <Printer size={14} strokeWidth={2} aria-hidden />
      {label}
    </button>
  )
}
