import type { Project } from '@/types/content'
import { cn } from '@/lib/cn'
import LaptopFrame from './laptop-frame'
import PhoneFrame from './phone-frame'
import ScaledScreen from './scaled-screen'
import { SCREEN_SIZE, projectScreens } from './screens'

type Props = { project: Project; /** Puts the phone on the right instead of the left. */ mirrored?: boolean; className?: string }

/** Laptop with the main interface and a phone with the responsive view overlapping its corner. */
export default function DeviceShowcase({ project, mirrored = false, className }: Props) {
  const screens = projectScreens[project.slug]
  if (!screens) return null
  const { Desktop, Mobile } = screens
  return (
    <div className={cn('relative pb-[7%]', className)}>
      <LaptopFrame>
        <ScaledScreen {...SCREEN_SIZE.desktop} label={project.visuals.desktop}>
          <Desktop />
        </ScaledScreen>
      </LaptopFrame>
      <div className={cn('device-phone absolute bottom-0 w-[22%]', mirrored ? 'right-[2%]' : 'left-[2%]')}>
        <PhoneFrame>
          <ScaledScreen {...SCREEN_SIZE.mobile} label={project.visuals.mobile}>
            <Mobile />
          </ScaledScreen>
        </PhoneFrame>
      </div>
    </div>
  )
}
