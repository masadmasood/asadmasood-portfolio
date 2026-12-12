import type { ReactNode } from 'react'
import { Mail, Phone } from 'lucide-react'
import { contact } from '@/data/site'
import { sectionCopy } from '@/data/sections'
import ArrowRoll from '@/components/ui/arrow-roll'
import Reveal from '@/components/ui/reveal'
import SectionHeading from '@/components/ui/section-heading'
import WhatsAppIcon from '@/components/ui/icons/whatsapp-icon'

type Method = { label: string; value: string; href: string; icon: ReactNode; external?: boolean }

const METHODS: Method[] = [
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, icon: <Mail size={18} strokeWidth={1.8} aria-hidden /> },
  { label: 'Phone', value: contact.phone, href: contact.phoneHref, icon: <Phone size={18} strokeWidth={1.8} aria-hidden /> },
  { label: 'WhatsApp', value: 'Chat on WhatsApp', href: contact.whatsapp, icon: <WhatsAppIcon size={18} />, external: true },
]

/** Get in Touch: direct channels on the left, a message form on the right. */
export default function Contact() {
  const copy = sectionCopy.contact
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="glass-clear relative z-10 border-t border-line bg-canvas py-24 md:py-32"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={copy.eyebrow}
            title={copy.title}
            titleId="contact-title"
            lead={copy.lead}
            leadClassName="max-w-[30rem]"
          />
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:self-end">
          <Reveal delay={160}>
            <ul className="divide-y divide-line border-y border-line">
              {METHODS.map(({ label, value, href, icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group -mx-3 flex items-center gap-4 rounded-2xl px-3 py-4 transition-colors duration-300 hover:bg-stone/80 focus-visible:bg-stone/80 active:bg-stone"
                  >
                    <span className="glass-chip grid size-11 shrink-0 place-items-center rounded-xl bg-surface text-navy shadow-[0_0_0_1px_rgb(22_34_56/0.08)] transition-[background-color,color,box-shadow] duration-300 group-hover:bg-navy group-hover:text-white group-hover:shadow-none">
                      {icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.8125rem] font-medium text-muted">{label}</span>
                      <span className="block truncate text-[1.0625rem] font-bold tracking-[-0.01em] text-navy">{value}</span>
                    </span>
                    <ArrowRoll
                      direction="up-right"
                      size={17}
                      strokeWidth={1.85}
                      className="text-navy/50 transition-colors duration-300 group-hover:text-navy"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
