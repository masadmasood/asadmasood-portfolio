import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import Reveal from './reveal'
import SplitText from './split-text'

type Props = {
  eyebrow: string
  title: string
  titleId: string
  lead?: ReactNode
  className?: string
  titleClassName?: string
  leadClassName?: string
}

export default function SectionHeading({ eyebrow, title, titleId, lead, className, titleClassName, leadClassName }: Props) {
  return (
    <div className={className}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <SplitText id={titleId} text={title} className={cn('section-title mt-4', titleClassName)} />
      {lead && (
        <Reveal delay={160}>
          <p className={cn('text-lead mt-5 text-slate', leadClassName)}>{lead}</p>
        </Reveal>
      )}
    </div>
  )
}
