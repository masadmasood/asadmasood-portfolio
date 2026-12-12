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

export const projectScreens: Record<string, ProjectScreenSet> = {
  vccs: { Desktop: VccsDesktop, Detail: VccsDetail, Mobile: VccsMobile },
  timesheet: { Desktop: TimesheetDesktop, Detail: TimesheetDetail, Mobile: TimesheetMobile },
  'worker-connect': { Desktop: WorkerConnectDesktop, Detail: WorkerConnectDetail, Mobile: WorkerConnectMobile },
}
