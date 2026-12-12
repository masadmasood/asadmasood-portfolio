import type { ReactNode } from 'react'
import { Mail, Phone } from 'lucide-react'
import { contact, site } from '@/data/site'
import { sectionCopy } from '@/data/sections'
import ArrowRoll from '@/components/ui/arrow-roll'
import LiveClock from '@/components/ui/live-clock'
import Reveal from '@/components/ui/reveal'
import SectionHeading from '@/components/ui/section-heading'
import InstagramIcon from '@/components/ui/icons/instagram-icon'
import WhatsAppIcon from '@/components/ui/icons/whatsapp-icon'
import ContactForm from './contact-form'

type Method = { label: string; value: string; href: string; icon: ReactNode; external?: boolean }

const METHODS: Method[] = [
  { label: 'Email', value: contact.email, href: `mailto:${contact.email}`, icon: <Mail size={18} strokeWidth={1.8} aria-hidden /> },
  { label: 'Phone', value: contact.phone, href: contact.phoneHref, icon: <Phone size={18} strokeWidth={1.8} aria-hidden /> },
  { label: 'WhatsApp', value: 'Chat on WhatsApp', href: contact.whatsapp, icon: <WhatsAppIcon size={18} />, external: true },
  { label: 'Instagram', value: contact.instagramHandle, href: contact.instagram, icon: <InstagramIcon size={18} />, external: true },
]

/** Get in Touch: direct channels on the left, a message form on the right. */
export default function Contact() {
  const copy = sectionCopy.contact
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative z-10 border-t border-line bg-canvas py-24 md:py-32">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow={copy.eyebrow}
            title={copy.title}
            titleId="contact-title"
            lead={copy.lead}
            leadClassName="max-w-[30rem]"
          />
          <Reveal delay={200}>
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {METHODS.map(({ label, value, href, icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group -mx-3 flex items-center gap-4 rounded-2xl px-3 py-4 transition-colors duration-300 hover:bg-stone/80 focus-visible:bg-stone/80 active:bg-stone"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface text-navy shadow-[0_0_0_1px_rgb(22_34_56/0.08)] transition-[background-color,color,box-shadow] duration-300 group-hover:bg-navy group-hover:text-white group-hover:shadow-none">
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
          <Reveal delay={160}>
            <div className="mt-8 flex items-center gap-4 rounded-[1.25rem] bg-stone/70 px-5 py-4">
              <span aria-hidden className="relative flex size-2.5 shrink-0">
                <span className="absolute inset-0 animate-ping rounded-full bg-[#2f9e62]/50" />
                <span className="relative size-2.5 rounded-full bg-[#2f9e62]" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[0.9375rem] font-bold text-navy">{site.availability}</p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[0.8125rem] text-slate">
                  {site.location.city}, {site.location.country} ·
                  <span className="font-medium tabular-nums text-navy">
                    <LiveClock /> {site.location.timeZoneLabel}
                  </span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal variant="soft" delay={120} className="lg:col-span-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
