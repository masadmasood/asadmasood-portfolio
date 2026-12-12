import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

type Item = { label: string; icon: LucideIcon; badge?: string }

type Props = { brand: ReactNode; items: Item[]; active: number; footer?: ReactNode }

/** Navy application sidebar shared by the illustrative desktop screens. */
export default function AppSidebar({ brand, items, active, footer }: Props) {
  return (
    <aside className="flex w-[232px] shrink-0 flex-col bg-[#162238] px-4 pb-5 pt-6 text-white">
      <div className="px-2">{brand}</div>
      <ul className="mt-9 space-y-1">
        {items.map(({ label, icon: Icon, badge }, index) => (
          <li
            key={label}
            className={cn(
              'flex items-center gap-3 rounded-[10px] px-3 py-[10px] text-[14px] font-medium',
              index === active ? 'bg-white/[0.11] text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]' : 'text-white/60',
            )}
          >
            <Icon size={18} strokeWidth={1.8} />
            <span className="flex-1">{label}</span>
            {badge && <span className="rounded-full bg-[#8e7f6b] px-2 py-[1px] text-[11px] font-bold text-white">{badge}</span>}
          </li>
        ))}
      </ul>
      {footer && <div className="mt-auto">{footer}</div>}
    </aside>
  )
}
