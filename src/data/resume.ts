/** Web resume content. Roles, education and projects come from `career.ts` and `projects.ts`. */
export const resume = {
  eyebrow: 'Resume',
  summary:
    'Software and product engineer who takes products from idea to production. I built and launched VCCS, an AI career guidance platform, end to end; owned delivery of a multi-role timesheet and approval ERP; and helped migrate a live New York City workforce platform to React with zero downtime.',
  skills: [
    { group: 'Frontend', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'TanStack Table', 'React Hook Form'] },
    { group: 'Backend', items: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'NextAuth', 'Role-Based Access'] },
    { group: 'Data & AI', items: ['MongoDB', 'MySQL', 'Phi-4 Fine-Tuning'] },
    { group: 'Delivery', items: ['Figma Handoff', 'Vercel', 'Technical SEO', 'Agile Sprints'] },
  ],
  labels: {
    back: 'Back to Home',
    summary: 'Profile',
    experience: 'Experience',
    projects: 'Selected Projects',
    education: 'Education',
    skills: 'Skills',
    contact: 'Contact',
    caseStudy: 'Read case study',
  },
} as const
