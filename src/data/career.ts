import type { EducationItem, ExperienceItem } from '@/types/content'

export const experience = [
  {
    period: 'Jun 2026 – Present',
    role: 'Full Stack Engineer',
    org: 'Telzyx SMC',
    place: 'Remote',
    body: 'Building client web applications end to end in Next.js and Node.js — from Figma handoff and REST API integration to Vercel deployment and technical SEO.',
    highlights: [
      'Build client applications in Next.js and Node.js, turning Figma designs into responsive interfaces and integrating REST APIs.',
      'Manage Vercel releases, environment configuration, and domain setup. Resolve indexing issues and configure canonical URLs and structured data.',
    ],
  },
  {
    period: 'Feb 2026 – May 2026',
    role: 'Java & JavaScript Developer',
    org: 'NYC Office of Technology & Innovation',
    place: 'New York, Remote',
    body: 'Contributed to migrating WorkerConnect from Java to React, shipping production modules from the first sprint by reverse-engineering legacy patterns.',
    highlights: [
      'Shipped React modules for WorkerConnect from the first sprint, mapping legacy Java business rules and preserving role-based workflows during the live migration.',
      'Integrated existing enterprise REST APIs, improved response and error handling, and regression-tested each release against legacy behaviour. The migration kept live operations running without downtime.',
    ],
  },
  {
    period: 'Sep 2025 – Jan 2026',
    role: 'MERN Stack Developer',
    org: 'Minds Tek AI Corporation',
    place: 'Vancouver, Remote',
    body: 'Owned delivery of the Timesheet ERP (multi-role dashboards, approvals, virtualized tables) and built interfaces for Artus AI.',
    highlights: [
      'Led frontend delivery for the Timesheet ERP and built interfaces for Artus AI. Replaced spreadsheet tracking with validated timesheet entry, a shared approval queue, and role-based reporting.',
      'Virtualised large reporting tables with TanStack Table and shipped Express and MySQL fixes so approvals and reports reflected the same status.',
    ],
  },
] satisfies (ExperienceItem & { highlights: string[] })[]

export const education: EducationItem[] = [
  {
    degree: 'MS Software Engineering',
    school: 'University of Chenab, Gujrat',
    period: 'Sep 2025 – Present',
    status: 'In Progress',
    detail: 'Advancing software architecture and systems engineering alongside full-time product delivery.',
  },
  {
    degree: 'BS Computer Science',
    school: 'GIFT University, Gujranwala',
    period: 'Completed 2024',
    status: 'Completed',
    detail: 'Core computer science foundations, completed while independently building and launching VCCS.',
  },
  {
    degree: 'Diploma of Associate Engineering (DAE)',
    school: 'Information Technology · Three-Year Diploma',
    period: 'Completed 2021',
    status: 'Completed',
    detail: 'A three-year technical diploma in information technology — the hands-on foundation for everything that followed.',
  },
]
