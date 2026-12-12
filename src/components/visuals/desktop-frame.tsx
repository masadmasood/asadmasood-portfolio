import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Studio-style desktop display on an aluminium stand. Pass the screen as children. */
export default function DesktopFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative', className)}>
      <div className="relative rounded-[clamp(0.6rem,1.3vw,1.1rem)] bg-[linear-gradient(180deg,#1f232b,#0b0d12)] p-[1.25%] shadow-[0_50px_90px_-40px_rgb(16_25_43/0.55),0_18px_40px_-24px_rgb(16_25_43/0.35),inset_0_0_0_1px_rgb(255_255_255/0.08)]">
        <div className="overflow-hidden rounded-[4px] bg-white">{children}</div>
      </div>
      {/* stand: neck and foot */}
      <div aria-hidden className="relative flex flex-col items-center">
        <div
          className="h-[clamp(36px,7vw,92px)] w-[15%] bg-[linear-gradient(90deg,#b4bac3_0%,#e8ebef_45%,#c3c8cf_70%,#9ea4ae_100%)]"
          style={{ clipPath: 'polygon(12% 0, 88% 0, 100% 100%, 0 100%)' }}
        />
        <div className="h-[clamp(5px,0.75vw,10px)] w-[29%] rounded-[3px_3px_8px_8px] bg-[linear-gradient(180deg,#f1f3f5,#aab0b9)] shadow-[0_14px_22px_-10px_rgb(16_25_43/0.45)]" />
      </div>
    </div>
  )
}
