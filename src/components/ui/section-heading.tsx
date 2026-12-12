import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import Reveal from './reveal'
import SplitText from './split-text'

type Props = {
  eyebrow: string
  title: string
  /** Id of the heading, referenced by the section's `aria-labelledby`. */
  titleId: string
  lead?: ReactNode
  className?: string
  titleClassName?: string
  leadClassName?: string
}

/** Eyebrow, word-by-word title and optional lead paragraph shared by the homepage sections. */
export default function SectionHeading({ eyebrow, title, titleId, lead, className, titleClassName, leadClassName }: Props) {
  return (
    <div className={className}>
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
      </Reveal>
      <SplitText id={titleId} text={title} className={cn('section-title mt-4', titleClassName)} />
      {lead && (
        <Reveal delay={160}>
          <p className={cn('t-lead mt-5 text-slate', leadClassName)}>{lead}</p>
        </Reveal>
      )}
    </div>
  )
}
