import type { ImageAsset } from '@/types/content'
import { education, experience } from './career'
import { contact, site } from './site'

export const resume = {
  name: 'Muhammad Asad Masood',
  title: 'Product Engineer',
  portrait: { src: '/images/resume-portrait.avif', width: 500, height: 481, alt: 'Portrait of Muhammad Asad Masood' } satisfies ImageAsset,
  links: [
    { kind: 'website', label: 'asadmasood.com', href: site.url },
    { kind: 'linkedin', label: 'linkedin.com/in/masadmasood', href: contact.linkedin },
    { kind: 'github', label: 'github.com/masadmasood', href: contact.github },
  ],
  about:
    'Product Engineer with 2+ years of production experience building full-stack JavaScript applications: React.js and Next.js frontends, Node.js and Express.js REST APIs, and MongoDB/MySQL data layers. Shipped a live NYC government workforce platform, a SaaS timesheet ERP and an AI product, deployed on Vercel.',
  contact: {
    phone: contact.phone.replace(/\d{7}$/, 'XX XXXXX'),
    email: 'contact@xxxxxx',
    location: `${site.location.city} · ${site.location.country}`,
  },
  education,
  experience,
  skills: [
    { kind: 'languages', label: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'HTML5', 'CSS3'] },
    {
      kind: 'frontend',
      label: 'Frontend',
      items: ['React.js', 'Next.js', 'App Router', 'SSR/SSG/ISR', 'Astro', 'Tailwind CSS', 'shadcn/ui'],
    },
    {
      kind: 'state',
      label: 'State & Data',
      items: ['Zustand', 'Redux Toolkit', 'TanStack Query', 'TanStack Table', 'React Hook Form', 'Zod'],
    },
    {
      kind: 'backend',
      label: 'Backend & APIs',
      items: ['Node.js', 'Express.js', 'Fastify', 'FastAPI', 'REST APIs', 'API Routes', 'Server Actions'],
    },
    {
      kind: 'databases',
      label: 'Storage & Access',
      items: ['MongoDB', 'Mongoose', 'MySQL', 'Schema design', 'Query optimization', 'JWT', 'NextAuth', 'RBAC'],
    },
    { kind: 'devops', label: 'DevOps & Testing', items: ['Git', 'GitHub', 'CI/CD', 'Vercel', 'Docker', 'Jest', 'Vitest'] },
  ],
  headings: {
    about: 'About Me',
    contact: 'Contact',
    education: 'Education',
    experience: 'Experience',
    skills: 'Technical Skills',
    print: 'Print',
    back: 'Back',
  },
} as const
