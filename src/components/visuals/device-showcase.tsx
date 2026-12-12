import type { Project } from '@/types/content'
import { cn } from '@/lib/cn'
import LaptopFrame from './laptop-frame'
import PhoneFrame from './phone-frame'
import ScaledScreen from './scaled-screen'
import { projectScreens } from './screens'
import { SCREEN_SIZE } from './screens/screen-size'

type Props = { project: Project; mirrored?: boolean; className?: string }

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
