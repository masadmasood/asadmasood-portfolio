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
  details: { label: string; value: string }[]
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
      'Students take an aptitude test and get degree and career recommendations they can act on. I owned all of it: the Next.js frontend, the FastAPI backend, a Phi-4 model fine-tuned on O*NET data, and an accessible interface for first-time users.',
    details: [
      { label: 'Role', value: 'Sole engineer and designer' },
      { label: 'Stack', value: 'Next.js, FastAPI, MongoDB, Phi-4' },
      { label: 'Year', value: '2024–2025' },
    ],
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
      'A multi-role ERP for timesheets, approvals, contracts and reporting. I led delivery end to end, modelled every approval as a single status, and made tables with thousands of rows feel instant through virtualization and a move to TanStack Table.',
    details: [
      { label: 'Role', value: 'Full Stack Engineer' },
      { label: 'Stack', value: 'React, Node.js, Express, MySQL' },
      { label: 'Year', value: '2025–2026' },
    ],
    image: timesheetImg,
    imageAlt: 'Timesheet approval table with an approval drawer open on the right',
  },
  {
    id: 'worker-connect',
    name: 'Worker Connect',
    fullName: 'NYC government workforce platform',
    statement: 'Rebuilding a live New York City platform in React, without stopping it.',
    summary:
      "Part of the team migrating NYC's WorkerConnect from Java to React. I rebuilt assigned modules, connected them to existing APIs, and shipped to production with zero disruption to the people running the city's workforce programs.",
    details: [
      { label: 'Role', value: 'Frontend Engineer, contract' },
      { label: 'Client', value: 'NYC Office of Technology & Innovation' },
      { label: 'Year', value: '2026' },
    ],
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
