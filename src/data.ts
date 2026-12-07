import vccsImg from '@/assets/vccs.webp'
import timesheetImg from '@/assets/timesheet.webp'
import workerImg from '@/assets/worker-connect.webp'

export const EMAIL = 'muhammadasadmasood.work@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/masadmasood/'
export const GITHUB = 'https://github.com/masadmasood'

export type Project = {
  id: string
  index: string
  name: string
  fullName: string
  period: string
  role: string
  statement: string
  summary: string
  highlights: string[]
  stack: string
  note: string
  image: string
  imageAlt: string
  liveUrl?: string
  caseStudy: {
    problem: string
    solution: string
    outcome: string
    learnings: string[]
  }
}

export const projects: Project[] = [
  {
    id: 'vccs',
    index: '01',
    name: 'VCCS',
    fullName: 'Virtual Career Counselling System',
    period: '2024 – 2025',
    role: 'Independent Product · Sole Engineer',
    statement: 'AI-powered career and degree guidance built end to end, from first idea to public launch.',
    summary:
      'Students complete an aptitude assessment and receive structured degree recommendations, career pathways, and a guided consultation dashboard.',
    highlights: [
      'Owned Next.js App Router frontend, FastAPI backend, MongoDB persistence, and WCAG-accessible UI',
      'Fine-tuned Phi-4 on the O*NET occupational dataset for personalized degree and career guidance',
      'Launched and maintained publicly for students at vccs.com.pk',
    ],
    stack: 'Next.js · FastAPI · MongoDB · NextAuth · Phi-4 · Tailwind CSS',
    note: 'Live at vccs.com.pk',
    image: vccsImg,
    imageAlt: 'VCCS student dashboard showing a career report with ranked degree matches',
    liveUrl: 'https://vccs.com.pk',
    caseStudy: {
      problem:
        'First-time student visitors faced too many disconnected decision points before reaching actionable career guidance, causing early drop-off.',
      solution:
        'Designed a clear, progressive sequence: trust-building discovery pages, concise profiling and aptitude testing, personalized recommendations, and a focused consultation dashboard.',
      outcome:
        'Launched publicly at vccs.com.pk with a straightforward onboarding-to-report journey and reusable Next.js architecture.',
      learnings: [
        'Guidance products win on clarity of the next step, not feature density.',
        'Clear transitions between onboarding, testing, and report phases keep first-time users confident.',
      ],
    },
  },
  {
    id: 'timesheet',
    index: '02',
    name: 'MindsTek AI Timesheet',
    fullName: 'Multi-Role Timesheet & Approval ERP',
    period: 'Sep 2025 – Jan 2026',
    role: 'Full Stack Engineer · Minds Tek AI',
    statement: 'Turning spreadsheet-driven tracking into one structured approval and reporting queue.',
    summary:
      'Owned end-to-end delivery of role-aware timesheet submissions, reviewer queues, contract modules, and manager reporting inside an operational ERP platform.',
    highlights: [
      'Eliminated large-table lag with virtualization, infinite scroll, and migration to TanStack Table',
      'Modelled approval statuses as a single source of truth across submitter, reviewer, and manager views',
      'Unblocked sprints by shipping Node.js / Express REST endpoints and fixing MySQL data integrity',
    ],
    stack: 'React · TypeScript · TanStack Table · React Hook Form · Node.js · Express · MySQL',
    note: 'One approval status drives every screen',
    image: timesheetImg,
    imageAlt: 'Timesheet approval table with an approval drawer open on the right',
    caseStudy: {
      problem:
        'Manual spreadsheets slowed down reviews, obscured pending items, and left managers without reliable operational reporting across teams.',
      solution:
        'Built role-separated dashboards around a finite approval state machine, giving employees clear draft/submit flows, reviewers a single queue, and managers filterable reporting.',
      outcome:
        'Cut approval round-trips, kept heavy data tables responsive at scale, and established reusable workflow patterns adopted across sibling ERP modules.',
      learnings: [
        'Treating approval status as one authoritative state eliminates scattered UI edge-case bugs.',
        'Reporting belongs inside the workflow from day one rather than bolted on afterward.',
      ],
    },
  },
  {
    id: 'worker-connect',
    index: '03',
    name: 'Worker Connect',
    fullName: 'NYC Government Workforce Platform',
    period: 'Feb 2026 – May 2026',
    role: 'Frontend Engineer (Contract) · NYC OTI',
    statement: 'Migrating a live New York City workforce platform from Java to React with zero downtime.',
    summary:
      'Rebuilt workflow-critical modules in React and connected them to existing government REST APIs while preserving live operational continuity.',
    highlights: [
      'Shipped production-ready React modules from the first sprint with minimal onboarding',
      'Independently reverse-engineered legacy enterprise patterns to prevent workflow regressions',
      'Strengthened API data handling and UI predictability across role-based coordinator screens',
    ],
    stack: 'React · TypeScript · Enterprise REST APIs · Role-Based Workflows',
    note: 'Zero disruption to live operations',
    image: workerImg,
    imageAlt: 'WorkerConnect case management screen with a worker profile and status stepper',
    caseStudy: {
      problem:
        'A live municipal workforce platform depended on legacy Java modules where even minor regressions could disrupt daily operations for coordinators and supervisors.',
      solution:
        'Scoped every change strictly to ticket requirements, reverse-engineered legacy state and API behaviors, and rebuilt assigned screens in clean, maintainable React.',
      outcome:
        'Delivered modernized operational modules directly into active production with zero disruption to live government workflows.',
      learnings: [
        'Product thinking is just as critical during migrations and maintenance as in greenfield builds.',
        'Predictability and regression discipline build real trust on mission-critical teams.',
      ],
    },
  },
]

export const process = [
  {
    step: '01',
    title: 'Understand',
    body: 'Clarify the problem, real user workflows, and scope before writing a line of code.',
  },
  {
    step: '02',
    title: 'Prototype',
    body: 'Map interactions, states, and layouts early so the product logic is validated fast.',
  },
  {
    step: '03',
    title: 'Build',
    body: 'Engineer clean interfaces, APIs, and data layers with real edge cases handled.',
  },
  {
    step: '04',
    title: 'Deliver',
    body: 'Launch reliably to production, monitor real usage, and refine what matters.',
  },
]

export const experience = [
  {
    period: 'Jun 2026 – Present',
    role: 'Full Stack Engineer',
    org: 'Telzyx SMC',
    place: 'Remote',
    body: 'Building client web applications end to end in Next.js and Node.js — from Figma handoff and REST API integration to Vercel deployment and technical SEO.',
  },
  {
    period: 'Feb 2026 – May 2026',
    role: 'Frontend Engineer (Contract)',
    org: 'NYC Office of Technology & Innovation',
    place: 'New York, Remote',
    body: 'Contributed to migrating WorkerConnect from Java to React, shipping production modules from the first sprint by reverse-engineering legacy patterns.',
  },
  {
    period: 'Sep 2025 – Jan 2026',
    role: 'Full Stack Engineer',
    org: 'Minds Tek AI Corporation',
    place: 'Vancouver, Remote',
    body: 'Owned delivery of the Timesheet ERP (multi-role dashboards, approvals, virtualized tables) and built interfaces for Artus AI.',
  },
  {
    period: '2024 – 2025',
    role: 'Founder & Sole Engineer',
    org: 'VCCS',
    place: 'Independent Product',
    body: 'Independently designed, engineered, and launched an AI-powered career counselling platform for students, live at vccs.com.pk.',
  },
  {
    period: 'Aug 2024 – Feb 2025',
    role: 'Frontend Developer',
    org: 'Softlinks',
    place: 'Islamabad, On-site',
    body: 'Built responsive product UI from design specs across hotel management and business workflow modules with REST API integrations.',
  },
]

export const education = [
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
