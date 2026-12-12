'use client'

import { CircleAlert, CircleCheck, Send } from 'lucide-react'
import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { contact } from '@/data/site'
import { sectionCopy } from '@/data/sections'
import { cn } from '@/lib/cn'
import RollLabel from '@/components/ui/roll-label'
import WhatsAppIcon from '@/components/ui/icons/whatsapp-icon'

type Fields = { name: string; email: string; topic: string; message: string }
type FieldName = keyof Fields
type Errors = Partial<Record<FieldName, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MESSAGE_MAX = 1500
const ORDER: FieldName[] = ['name', 'email', 'message']

const INPUT =
  'glass-field w-full rounded-xl border bg-canvas px-4 text-[1rem] text-navy placeholder:text-muted/70 transition-[border-color,background-color,box-shadow] duration-200 hover:border-navy/30 focus:border-navy focus:bg-surface focus:shadow-[0_0_0_4px_rgb(22_34_56/0.08)] focus:outline-none'

function validate(fields: Fields): Errors {
  const errors: Errors = {}
  if (fields.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!EMAIL_PATTERN.test(fields.email.trim())) errors.email = 'Please enter a valid email address.'
  if (fields.message.trim().length < 10) errors.message = 'Please write a short message (at least 10 characters).'
  return errors
}

function compose(fields: Fields) {
  const subject = `${fields.topic}: message from ${fields.name.trim()}`
  const body = `${fields.message.trim()}\n\n${fields.name.trim()}\n${fields.email.trim()}`
  return { subject, body }
}

/**
 * Contact form for a fully static site: it validates inline, then hands the message to the
 * visitor's email app (or WhatsApp) with every field filled in, so nothing is stored here.
 */
export default function ContactForm() {
  const copy = sectionCopy.contact
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [fields, setFields] = useState<Fields>({ name: '', email: '', topic: copy.topics[0] ?? '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const update = (name: FieldName, value: string) => {
    setFields((current) => ({ ...current, [name]: value }))
    // clear an error as soon as the field becomes valid
    if (errors[name]) setErrors((current) => ({ ...current, [name]: validate({ ...fields, [name]: value })[name] }))
  }

  const check = () => {
    const found = validate(fields)
    setErrors(found)
    const first = ORDER.find((name) => found[name])
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    return !first
  }

  const mailtoHref = () => {
    const { subject, body } = compose(fields)
    return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }
  const whatsappHref = () => {
    const { subject, body } = compose(fields)
    return `${contact.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!check()) return
    window.location.href = mailtoHref()
    setSent(true)
  }

  const onWhatsApp = () => {
    if (!check()) return
    window.open(whatsappHref(), '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  const fieldId = (name: FieldName) => `${uid}-${name}`
  const describedBy = (name: FieldName) => (errors[name] ? `${fieldId(name)}-error` : undefined)

  return (
    <div className="glass-panel relative overflow-hidden rounded-[1.75rem] bg-surface p-6 shadow-[0_0_0_1px_rgb(22_34_56/0.06),0_40px_80px_-48px_rgb(22_34_56/0.35)] sm:p-8 md:p-10">
      <div
        className={cn(
          'transition-[opacity,transform,translate,scale,rotate] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]',
          sent && 'pointer-events-none -translate-y-3 opacity-0',
        )}
        inert={sent}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[1.5rem] font-bold tracking-[-0.025em] text-navy">{copy.formTitle}</h3>
          <p className="text-[0.8125rem] font-medium text-muted">All fields are required</p>
        </div>

        <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-7 space-y-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id={fieldId('name')} label="Your Name" error={errors.name}>
              <input
                id={fieldId('name')}
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Jane Doe"
                value={fields.name}
                onChange={(event) => update('name', event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={describedBy('name')}
                className={cn(INPUT, 'h-[3.25rem]', errors.name ? 'border-[#b4372c]/60' : 'border-line')}
              />
            </Field>
            <Field id={fieldId('email')} label="Email Address" error={errors.email}>
              <input
                id={fieldId('email')}
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="jane@company.com"
                value={fields.email}
                onChange={(event) => update('email', event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={describedBy('email')}
                className={cn(INPUT, 'h-[3.25rem]', errors.email ? 'border-[#b4372c]/60' : 'border-line')}
              />
            </Field>
          </div>

          <fieldset>
            <legend className="text-[0.875rem] font-bold text-navy">What can I help with?</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {copy.topics.map((topic) => (
                <label key={topic} className="relative">
                  <input
                    type="radio"
                    name="topic"
                    value={topic}
                    checked={fields.topic === topic}
                    onChange={() => update('topic', topic)}
                    className="peer absolute inset-0 cursor-pointer opacity-0"
                  />
                  <span className="glass-chip pointer-events-none flex h-10 items-center rounded-full border border-line bg-canvas px-4 text-[0.875rem] font-medium text-navy/80 transition-[background-color,border-color,color] duration-200 peer-hover:border-navy/35 peer-checked:border-navy peer-checked:bg-navy peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy">
                    {topic}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <Field
            id={fieldId('message')}
            label="Message"
            error={errors.message}
            hint={
              <span className="tabular-nums">
                {fields.message.length}/{MESSAGE_MAX}
              </span>
            }
          >
            <textarea
              id={fieldId('message')}
              name="message"
              rows={5}
              maxLength={MESSAGE_MAX}
              placeholder="A few lines about the product, the timeline and where you need help."
              value={fields.message}
              onChange={(event) => update('message', event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={describedBy('message')}
              className={cn(INPUT, 'block resize-none py-3.5 leading-relaxed', errors.message ? 'border-[#b4372c]/60' : 'border-line')}
            />
          </Field>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <button type="submit" className="btn-primary group justify-center">
              <RollLabel>Send Message</RollLabel>
              <Send
                size={16}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
            <button type="button" onClick={onWhatsApp} className="btn-outline group justify-center">
              <WhatsAppIcon size={17} />
              <RollLabel>Send via WhatsApp</RollLabel>
            </button>
          </div>
          <p className="text-[0.8125rem] leading-relaxed text-muted">{copy.formNote}</p>
        </form>
      </div>

      {/* confirmation replaces the form in place once a channel has been opened */}
      <div
        role="status"
        aria-live="polite"
        className={cn(
          'absolute inset-0 flex flex-col items-start justify-center p-6 transition-[opacity,transform,translate,scale,rotate] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] sm:p-8 md:p-12',
          sent ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
        )}
      >
        {sent && (
          <>
            <span className="grid size-14 place-items-center rounded-full bg-[#e3f4ea] text-[#1f7a4a]">
              <CircleCheck size={28} strokeWidth={1.8} aria-hidden />
            </span>
            <h3 className="mt-6 text-[1.75rem] font-bold leading-tight tracking-[-0.03em] text-navy">{copy.success.title}</h3>
            <p className="mt-3 max-w-[30rem] text-slate">{copy.success.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={mailtoHref()} className="btn-primary group">
                <RollLabel>Open Email Again</RollLabel>
              </a>
              <a href={whatsappHref()} target="_blank" rel="noreferrer" className="btn-outline group">
                <WhatsAppIcon size={17} />
                <RollLabel>Send on WhatsApp</RollLabel>
              </a>
            </div>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="-mx-1 mt-6 rounded-md px-1 py-1 text-[0.9375rem] font-medium text-navy underline decoration-navy/30 underline-offset-4 transition-colors hover:decoration-navy"
            >
              Edit my message
            </button>
          </>
        )}
      </div>
    </div>
  )
}

type FieldProps = { id: string; label: string; error?: string; hint?: ReactNode; children: ReactNode }

function Field({ id, label, error, hint, children }: FieldProps) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[0.875rem] font-bold text-navy">
          {label}
        </label>
        {hint && <span className="text-[0.75rem] text-muted">{hint}</span>}
      </div>
      {children}
      <p
        id={`${id}-error`}
        className={cn(
          'flex items-center gap-1.5 overflow-hidden text-[0.8125rem] font-medium text-[#b4372c] transition-[max-height,opacity,margin] duration-300',
          error ? 'mt-2 max-h-8 opacity-100' : 'max-h-0 opacity-0',
        )}
      >
        <CircleAlert size={14} strokeWidth={2} aria-hidden className="shrink-0" />
        {error}
      </p>
    </div>
  )
}
