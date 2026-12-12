import { BatteryFull, Signal, Wifi } from 'lucide-react'
import { cn } from '@/lib/cn'

/** iOS-style status bar for the illustrative phone screens (the island is drawn by the frame). */
export default function PhoneStatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={cn(
        'flex h-[54px] items-center justify-between px-8 pt-1 text-[15px] font-semibold',
        dark ? 'text-white' : 'text-[#10192b]',
      )}
    >
      <span>9:41</span>
      <span className="flex items-center gap-1.5">
        <Signal size={16} strokeWidth={2.4} />
        <Wifi size={16} strokeWidth={2.4} />
        <BatteryFull size={22} strokeWidth={1.8} />
      </span>
    </div>
  )
}
