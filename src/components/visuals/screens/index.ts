import type { ComponentType } from 'react'
import TimesheetDesktop from './timesheet-desktop'
import TimesheetDetail from './timesheet-detail'
import TimesheetMobile from './timesheet-mobile'
import VccsDesktop from './vccs-desktop'
import VccsDetail from './vccs-detail'
import VccsMobile from './vccs-mobile'
import WorkerConnectDesktop from './worker-connect-desktop'
import WorkerConnectDetail from './worker-connect-detail'
import WorkerConnectMobile from './worker-connect-mobile'

export type ProjectScreenSet = { Desktop: ComponentType; Detail: ComponentType; Mobile: ComponentType }

/** Illustrative interface recreations per project slug (see `ProjectVisuals` for their descriptions). */
export const projectScreens: Record<string, ProjectScreenSet> = {
  vccs: { Desktop: VccsDesktop, Detail: VccsDetail, Mobile: VccsMobile },
  timesheet: { Desktop: TimesheetDesktop, Detail: TimesheetDetail, Mobile: TimesheetMobile },
  'worker-connect': { Desktop: WorkerConnectDesktop, Detail: WorkerConnectDetail, Mobile: WorkerConnectMobile },
}

/** Design sizes the screens are drawn at before being scaled into a frame. */
export const SCREEN_SIZE = {
  desktop: { width: 1280, height: 800 },
  mobile: { width: 390, height: 844 },
} as const
