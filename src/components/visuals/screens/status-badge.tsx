import { cn } from '@/lib/cn'

export type BadgeTone = 'amber' | 'green' | 'red' | 'blue' | 'slate'

const TONES: Record<BadgeTone, string> = {
  amber: 'bg-[#fbf1dc] text-[#9a6a12]',
  green: 'bg-[#e3f4ea] text-[#1f7a4a]',
  red: 'bg-[#fbe6e4] text-[#b4372c]',
  blue: 'bg-[#e6edf8] text-[#274472]',
  slate: 'bg-[#eef0f3] text-[#4b5466]',
}

/** Small status pill used inside the illustrative screens. */
export default function StatusBadge({ tone, label, className }: { tone: BadgeTone; label: string; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] text-[12px] font-semibold', TONES[tone], className)}>
      <span className="size-[6px] rounded-full bg-current opacity-80" />
      {label}
    </span>
  )
}
