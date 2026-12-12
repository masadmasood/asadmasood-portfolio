'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import { useSectionNavigation } from '@/hooks/use-section-navigation'
import { routes } from '@/lib/routes'
import type { SectionId } from '@/types/content'

type Props = { section: SectionId; className?: string; 'aria-label'?: string; children: ReactNode }

export default function SectionLink({ section, children, ...props }: Props) {
  const { navigateToSection } = useSectionNavigation()

  return (
    <Link href={routes.section(section)} prefetch={false} onClick={(event) => navigateToSection(event, section)} {...props}>
      {children}
    </Link>
  )
}
