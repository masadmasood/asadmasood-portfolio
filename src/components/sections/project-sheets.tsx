import type { ReactNode } from 'react'
import { useProjectSheets } from '@/animations/project-sheets'

export default function ProjectSheets({ children }: { children: ReactNode }) {
  const ref = useProjectSheets()
  return <div ref={ref} className="mt-14 md:mt-16">{children}</div>
}
