import { cn } from '@/lib/cn'

const TONES = ['bg-[#162238] text-white', 'bg-[#e6edf8] text-[#274472]', 'bg-[#efe9df] text-[#6f624f]', 'bg-[#e3f4ea] text-[#1f7a4a]']

/** Initials avatar for the placeholder people in the illustrative screens. */
export default function Avatar({
  name,
  size = 34,
  tone = 0,
  className,
}: {
  name: string
  size?: number
  tone?: number
  className?: string
}) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
  return (
    <span
      className={cn('grid shrink-0 place-items-center rounded-full font-bold', TONES[tone % TONES.length], className)}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </span>
  )
}
