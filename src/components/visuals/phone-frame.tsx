import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Modern phone with thin bezels, a dynamic island and side buttons. Pass the screen as children. */
export default function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative', className)}>
      {/* side buttons */}
      <span aria-hidden className="absolute -left-[1.6%] top-[17%] h-[4%] w-[1.8%] rounded-l-sm bg-[#2a2e37]" />
      <span aria-hidden className="absolute -left-[1.6%] top-[24%] h-[7.5%] w-[1.8%] rounded-l-sm bg-[#2a2e37]" />
      <span aria-hidden className="absolute -right-[1.6%] top-[22%] h-[11%] w-[1.8%] rounded-r-sm bg-[#2a2e37]" />
      <div className="relative rounded-[17%/8%] bg-[linear-gradient(160deg,#3a3f49,#101318_40%,#1d2128)] p-[3.4%] shadow-[0_40px_70px_-30px_rgb(16_25_43/0.6),0_14px_28px_-16px_rgb(16_25_43/0.4),inset_0_0_0_1px_rgb(255_255_255/0.12)]">
        <div className="relative overflow-hidden rounded-[14%/6.6%] bg-black">
          {children}
          <span aria-hidden className="absolute left-1/2 top-[1.6%] h-[3.6%] w-[31%] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  )
}
