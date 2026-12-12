import type { ImageAsset } from '@/types/content'
import { contact, site } from './site'

/**
 * Web resume, mirroring the PDF resume section for section. The email is the site-wide address
 * (contact@asadmasood.com) so every page uses the same contact details.
 */
export const resume = {
  name: 'Muhammad Asad Masood',
  title: 'Full Stack Engineer',
  portrait: { src: '/images/resume-portrait.webp', width: 500, height: 481, alt: 'Portrait of Muhammad Asad Masood' } satisfies ImageAsset,
  links: [
    { kind: 'website', label: 'asadmasood.com', href: site.url },
    { kind: 'linkedin', label: 'linkedin.com/in/masadmasood', href: contact.linkedin },
    { kind: 'github', label: 'github.com/masadmasood', href: contact.github },
  ],
  about:
    'Full Stack Engineer with 2+ years of production experience building full-stack JavaScript applications: React.js and Next.js frontends, Node.js and Express.js REST APIs, and MongoDB/MySQL data layers. Shipped a live NYC government workforce platform, a SaaS timesheet ERP and an AI product, deployed on Vercel.',
  contact: [
    { kind: 'phone', label: contact.phone, href: contact.phoneHref },
    { kind: 'email', label: contact.email, href: `mailto:${contact.email}` },
    { kind: 'location', label: `${site.location.city}, ${site.location.country}` },
  ],
  education: { year: '2024', degree: 'BS Computer Science', school: 'GIFT University, Gujranwala' },
  projects: [
    {
      name: 'VCCS',
      meta: 'vccs.com.pk',
      href: 'https://vccs.com.pk',
      summary: 'AI career counselling platform: Next.js, FastAPI, fine-tuned Phi-4 over O*NET data, MongoDB. Built solo end to end.',
    },
    {
      name: 'Timesheet ERP',
      meta: 'Minds Tek AI Corporation',
      summary: 'SaaS timesheet ERP: multi-role modules for timesheets, approvals, dashboards, contracts and reporting.',
    },
  ],
  experience: [
    {
      role: 'Full Stack Engineer',
      period: 'Jun 2026 – Present',
      org: 'Telzyx SMC Pvt Ltd · Islamabad – On-site',
      points: [
        'Build client web apps end to end in Next.js, Node.js and Tailwind CSS, from Figma handoff to REST API integration and release.',
        'Own deployments on Vercel: environment config, domain/DNS setup, build pipelines and post-release monitoring.',
        'Drive technical SEO: canonical setup, structured data, indexing fixes and Search Console resolution.',
      ],
    },
    {
      role: 'Full Stack Engineer (Contract)',
      period: 'Feb 2026 – May 2026',
      org: 'NYC Office of Technology & Innovation · New York City – Remote',
      points: [
        'Took tickets end to end on WorkerConnect, a live government workforce platform, across frontend and backend, deploying to Azure.',
        'Resolved production React issues, improved API data handling and refined legacy modules while keeping role-based workflows stable.',
        'Strengthened UI predictability and API data handling on a government-grade platform where screen continuity and stability were business-critical.',
      ],
    },
    {
      role: 'Full Stack Engineer (MERN)',
      period: 'Sep 2024 – Jan 2026',
      org: 'Minds Tek AI Corporation · Vancouver, Canada – Remote',
      points: [
        'Worked across two product tracks: an ERP-style timesheet and reporting system, and an internal AI product for product managers (Artus AI).',
        'Built multi-role modules for timesheets, approvals, dashboards, contracts and reporting with React.js, Node.js, Express.js and REST APIs.',
        'Led frontend delivery on the timesheet product: reusable UI patterns, API integrations, table-heavy workflows.',
      ],
    },
  ],
  /** Three columns, top to bottom, exactly as on the PDF. */
  skills: [
    [
      { label: 'Languages', value: 'JavaScript (ES6+), TypeScript, Java, HTML5, CSS3' },
      { label: 'Frontend', value: 'React.js, Next.js (App Router, SSR, SSG, ISR), Astro, Tailwind CSS, shadcn/ui' },
      { label: 'DevOps & Testing', value: 'Git, GitHub, CI/CD, Vercel, Docker, Jest, Vitest' },
    ],
    [
      { label: 'State & Data', value: 'Zustand, Redux Toolkit, TanStack Query, TanStack Table, React Hook Form, Zod' },
      { label: 'Backend & APIs', value: 'Node.js, Express.js, Fastify, FastAPI, REST API Development, Next.js API Routes, Server Actions' },
    ],
    [
      { label: 'Databases', value: 'MongoDB, Mongoose, MySQL, Schema Design, Query Optimization' },
      { label: 'Auth & Access Control', value: 'JWT, NextAuth, Role-Based Access Control (RBAC)' },
    ],
  ],
  headings: { about: 'About Me', contact: 'Contact', education: 'Education', projects: 'Projects', experience: 'Experience', skills: 'Technical Skills' },
} as const
