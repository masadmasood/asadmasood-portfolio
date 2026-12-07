import vccsImg from '@/assets/vccs.webp'
import timesheetImg from '@/assets/timesheet.webp'
import workerImg from '@/assets/worker-connect.webp'

export const EMAIL = 'muhammadasadmasood.work@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/masadmasood/'
export const GITHUB = 'https://github.com/masadmasood'

export type Project = {
  id: string
  name: string
  fullName: string
  statement: string
  summary: string
  meta: string
  note: string
  image: string
  imageAlt: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    id: 'vccs',
    name: 'VCCS',
    fullName: 'Virtual Career Counselling System',
    statement: 'A career counselling platform I built alone, from first idea to public launch.',
    summary:
      'Students take an aptitude test and get degree and career recommendations they can act on. Frontend, backend, a fine-tuned Phi-4 model and an accessible interface, all owned end to end.',
    meta: 'Sole engineer, 2024–2025',
    note: 'Live at vccs.com.pk',
    image: vccsImg,
    imageAlt: 'VCCS student dashboard showing a career report with ranked degree matches',
    liveUrl: 'https://vccs.com.pk',
  },
  {
    id: 'timesheet',
    name: 'MindsTek AI Timesheet',
    fullName: 'Timesheet ERP',
    statement: 'Turning spreadsheet approvals into one clear queue.',
    summary:
      'A multi-role ERP for timesheets, approvals and reporting. I led delivery end to end and made tables with thousands of rows feel instant.',
    meta: 'Full Stack Engineer, 2025–2026',
    note: 'One approval status drives every screen',
    image: timesheetImg,
    imageAlt: 'Timesheet approval table with an approval drawer open on the right',
  },
  {
    id: 'worker-connect',
    name: 'Worker Connect',
    fullName: 'NYC government workforce platform',
    statement: 'Rebuilding a live New York City platform in React, without stopping it.',
    summary:
      "Part of the team migrating NYC's WorkerConnect from Java to React. I rebuilt assigned modules on existing APIs and shipped them to production.",
    meta: 'Frontend Engineer for NYC OTI, 2026',
    note: 'Zero disruption to live operations',
    image: workerImg,
    imageAlt: 'WorkerConnect case management screen with a worker profile and status stepper',
  },
]

export const process = [
  {
    title: 'Understand',
    body: 'I start with the people and the workflow: who does what, in which order, and where it breaks today.',
  },
  {
    title: 'Prototype',
    body: 'I map flows and states before polishing screens, so we agree on how the product behaves early.',
  },
  {
    title: 'Build',
    body: 'Frontend, API and data together, with loading, error and permission states handled from day one.',
  },
  {
    title: 'Deliver',
    body: 'Shipped to production, monitored, and refined once real people start using it.',
  },
]

export const experience = [
  {
    period: 'Jun 2026 – Now',
    role: 'Full Stack Engineer',
    org: 'Telzyx SMC',
    place: 'Remote',
    body: 'Building client web apps end to end in Next.js and Node.js, from Figma handoff to production on Vercel, including technical SEO and site health.',
  },
  {
    period: 'Feb – May 2026',
    role: 'Frontend Engineer, contract',
    org: 'NYC Office of Technology & Innovation',
    place: 'New York, remote',
    body: 'Helped migrate WorkerConnect from Java to React. Shipped modules from the first sprint by reverse-engineering legacy patterns.',
  },
  {
    period: 'Sep 2025 – Jan 2026',
    role: 'Full Stack Engineer',
    org: 'Minds Tek AI',
    place: 'Vancouver, remote',
    body: 'Owned delivery of the Timesheet ERP and built interfaces for Artus AI, an internal AI product.',
  },
  {
    period: '2024 – 2025',
    role: 'Founder and sole engineer',
    org: 'VCCS',
    place: 'Independent product',
    body: 'Took a free AI career counselling platform from problem definition to public release at vccs.com.pk.',
  },
  {
    period: 'Aug 2024 – Feb 2025',
    role: 'Frontend Developer',
    org: 'Softlinks',
    place: 'Islamabad, on-site',
    body: 'Built responsive product UI from design specs for hotel management and business workflow modules.',
  },
]

export const education = [
  {
    degree: 'MS Software Engineering',
    school: 'University of Chenab, Gujrat',
    period: '2025 – present',
  },
  {
    degree: 'BS Computer Science',
    school: 'GIFT University, Gujranwala',
    period: 'Completed 2025',
  },
]

export const faqs = [
  {
    q: 'Do you work remotely with international teams?',
    a: "Yes. I'm based in Gujranwala, Pakistan and work fully remotely. I've shipped production work for teams in New York and Vancouver.",
  },
  {
    q: 'What kind of products do you build best?',
    a: 'Workflow-driven business software: SaaS platforms, ERP-style internal tools, multi-role approval dashboards, reporting systems and workforce platforms.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'React and Next.js on the frontend, Node.js and Express on the backend, with MongoDB or MySQL, TypeScript and Tailwind CSS. I deploy on Vercel.',
  },
  {
    q: 'Do you take freelance or contract projects?',
    a: "Yes. I'm open to freelance projects, short-term contracts and full-time roles. A short email about the product and timeline is the best way to start.",
  },
  {
    q: 'Can you join a project that already exists?',
    a: 'Yes. At NYC OTI I joined a live legacy codebase, learned its patterns and shipped modules from the first sprint without disrupting users.',
  },
]
