'use client'

import { useState } from 'react'
import { Eye, EyeOff, Mail, Phone } from 'lucide-react'
import { cn } from '@/lib/cn'

type Props = {
  kind: 'phone' | 'email'
  masked: string
}

type ContactValue = { text: string; href: string }

export default function ContactReveal({ kind, masked }: Props) {
  const [value, setValue] = useState<ContactValue | 'loading' | 'error' | null>(null)
  const contact = typeof value === 'object' ? value : null
  const loading = value === 'loading'
  const isPhone = kind === 'phone'
  const Icon = isPhone ? Phone : Mail
  const VisibilityIcon = contact ? EyeOff : Eye
  const label = isPhone ? 'phone number' : 'email address'
  const valueId = `resume-${kind}-value`
  const text = contact?.text ?? masked
  const domainStart = text.indexOf('@') + 1
  const display = isPhone ? (
    text.replace(/(\d{2})(\d{5})$/, '$1 $2').replaceAll(' ', ' · ')
  ) : (
    <>
      {text.slice(0, domainStart)}
      <wbr />
      {text.slice(domainStart)}
    </>
  )

  const toggle = async () => {
    if (loading) return
    if (contact) {
      setValue(null)
      return
    }

    setValue('loading')
    try {
      const { contact: details } = await import('@/data/site')
      setValue(isPhone ? { text: details.phone, href: details.phoneHref } : { text: details.email, href: `mailto:${details.email}` })
    } catch {
      setValue('error')
    }
  }

  return (
    <li>
      <div className="relative flex min-h-12 items-center gap-2.5 py-1.5 pr-8">
        <Icon size={32} strokeWidth={1.5} className="shrink-0 text-accent" aria-hidden />
        <div className="min-w-0">
          <span className="block text-xs font-bold text-muted">{isPhone ? 'Phone' : 'Email'}</span>
          <span
            id={valueId}
            className={cn('block leading-snug text-navy [overflow-wrap:anywhere]', isPhone ? 'text-[0.8125rem] tracking-tight' : 'text-sm')}
            aria-live="polite"
          >
            {contact ? (
              <a href={contact.href} className="rounded-sm underline decoration-detail/60 underline-offset-4 hover:text-accent">
                {display}
              </a>
            ) : (
              display
            )}
          </span>
        </div>
        <button
          type="button"
          onClick={() => void toggle()}
          aria-label={loading ? `Loading ${label}` : `${contact ? 'Hide' : 'Reveal'} ${label}`}
          aria-controls={valueId}
          aria-expanded={Boolean(contact)}
          aria-disabled={loading || undefined}
          className={cn(
            'group absolute inset-y-0 right-0 flex items-center justify-end rounded-xl',
            contact ? 'w-8' : 'left-0',
          )}
        >
          <span className="grid size-8 place-items-center rounded-full text-accent transition-colors group-hover:bg-stone">
            <VisibilityIcon size={16} strokeWidth={1.75} aria-hidden />
          </span>
        </button>
      </div>
      {value === 'error' && (
        <p role="status" className="ml-[2.625rem] text-sm text-slate">
          Couldn’t load this contact detail. Try again.
        </p>
      )}
    </li>
  )
}
