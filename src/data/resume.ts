import type { ImageAsset } from '@/types/content'
import { education, experience } from './career'
import { contact, site } from './site'

export const resume = {
  name: 'Muhammad Asad Masood',
  title: 'Product Engineer',
  portrait: { src: '/images/resume-portrait.avif', width: 500, height: 481, alt: 'Portrait of Muhammad Asad Masood' } satisfies ImageAsset,
  links: [
    { kind: 'website', platform: 'Portfolio', label: 'Asad', href: site.url },
    { kind: 'linkedin', platform: 'LinkedIn', label: 'masadmasood', href: contact.linkedin },
    { kind: 'github', platform: 'GitHub', label: 'masadmasood', href: contact.github },
  ],
  about: [
    'I build web products from design handoff to production, working across React and Next.js interfaces, backend APIs, and data models. My work includes a public workforce portal for New York City and a role-based ERP for timesheet submissions, approvals, and reporting.',
    'I independently designed, built, and launched VCCS, an AI career counselling platform. I fine-tuned Phi-4 on O*NET occupational data to turn student assessment results into ranked degree recommendations.',
  ],
  contact: {
    phone: contact.phone.replace(/\d{7}$/, 'XX XXXXX'),
    email: 'contact@xxxxxx',
    location: `${site.location.city} · ${site.location.country}`,
  },
  education,
  experience,
  skills: [
    { label: 'Frontend', items: ['React', 'Next.js App Router', 'Tailwind CSS', 'HTML', 'CSS'] },
    { label: 'Backend & APIs', items: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'NextAuth'] },
    { label: 'Data & AI', items: ['MongoDB', 'MySQL', 'Schema design', 'Phi-4 fine-tuning', 'O*NET'] },
    { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Java'] },
    { label: 'Forms, Tables & Access', items: ['React Hook Form', 'TanStack Table', 'Table virtualisation', 'Role-based access control'] },
    { label: 'Delivery & Quality', items: ['Git', 'GitHub', 'Vercel', 'Regression testing', 'Technical SEO'] },
  ],
  headings: {
    about: 'About Me',
    contact: 'Contact',
    education: 'Education',
    experience: 'Experience',
    skills: 'Technical Skills',
  },
} as const
