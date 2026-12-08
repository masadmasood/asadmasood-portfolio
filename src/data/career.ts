import type { EducationItem, ExperienceItem } from '@/types/content'

/** Roles, most recent first. */
export const experience: ExperienceItem[] = [
  {
    period: 'Jun 2026 – Present',
    role: 'Full Stack Engineer',
    org: 'Telzyx SMC',
    place: 'Remote',
    body: 'Building client web applications end to end in Next.js and Node.js — from Figma handoff and REST API integration to Vercel deployment and technical SEO.',
  },
  {
    period: 'Feb 2026 – May 2026',
    role: 'Java & JavaScript Developer',
    org: 'NYC Office of Technology & Innovation',
    place: 'New York, Remote',
    body: 'Contributed to migrating WorkerConnect from Java to React, shipping production modules from the first sprint by reverse-engineering legacy patterns.',
  },
  {
    period: 'Sep 2025 – Jan 2026',
    role: 'MERN Stack Developer',
    org: 'Minds Tek AI Corporation',
    place: 'Vancouver, Remote',
    body: 'Owned delivery of the Timesheet ERP (multi-role dashboards, approvals, virtualized tables) and built interfaces for Artus AI.',
  },
]

/** Degrees and diplomas, most recent first. */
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
    period: 'Completed Sep 2025',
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
