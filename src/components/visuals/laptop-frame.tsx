import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Laptop with a slim dark bezel and an aluminium base. Pass the screen as children. */
export default function LaptopFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('relative', className)}>
      {/* lid */}
      <div className="relative mx-auto w-[84%] rounded-t-[clamp(0.6rem,1.5vw,1.15rem)] bg-[linear-gradient(180deg,#22262f,#0c0e13)] px-[1.9%] pb-[1.6%] pt-[2.1%] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07),0_0_0_1px_rgb(10_14_22/0.35)]">
        <span
          aria-hidden
          className="absolute left-1/2 top-[0.8%] aspect-square w-[0.6%] -translate-x-1/2 rounded-full bg-[#30353f] ring-1 ring-black/40"
        />
        <div className="overflow-hidden rounded-[3px] bg-white">{children}</div>
      </div>
      {/* base: hinge, deck and the thumb notch */}
      <div aria-hidden className="relative">
        <div className="mx-auto h-[clamp(3px,0.45vw,6px)] w-[84%] bg-[linear-gradient(180deg,#5a606b,#2b2f37)]" />
        <div
          className="relative h-[clamp(9px,1.35vw,17px)] w-full bg-[linear-gradient(180deg,#eef0f3_0%,#cfd3d9_45%,#a3a9b3_100%)] shadow-[0_1px_0_rgb(255_255_255/0.8)_inset]"
          style={{ borderRadius: '0 0 50% 50% / 0 0 100% 100%' }}
        >
          <span className="absolute left-1/2 top-0 h-[42%] w-[14%] -translate-x-1/2 rounded-b-[6px] bg-[linear-gradient(180deg,#aeb4bd,#d3d7dd)]" />
        </div>
        <span className="absolute inset-x-[7%] -bottom-[clamp(10px,1.6vw,22px)] -z-10 h-[clamp(14px,2.4vw,32px)] rounded-[50%] bg-[rgb(16_25_43/0.28)] blur-xl" />
      </div>
    </div>
  )
}
