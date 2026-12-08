import vccsImg from '@/assets/vccs.webp'
import timesheetImg from '@/assets/timesheet.webp'
import workerImg from '@/assets/worker-connect.webp'
import vccsFloat from '@/assets/vccs-float.webp'
import timesheetFloat from '@/assets/timesheet-float.webp'
import workerFloat from '@/assets/worker-connect-float.webp'

export const EMAIL = 'muhammadasadmasood.work@gmail.com'
export const LINKEDIN = 'https://www.linkedin.com/in/masadmasood/'
export const GITHUB = 'https://github.com/masadmasood'
export const RESUME = 'https://asadmasood.com/resume'
export const WHATSAPP = 'https://wa.me/923304623227'

export type Project = {
  id: string
  index: string
  name: string
  fullName: string
  /** Three short outcomes shown on the homepage scene. */
  points: string[]
  client: string
  sector: string
  start: string
  end: string
  duration: string
  period: string
  role: string
  statement: string
  summary: string
  highlights: string[]
  stack: string
  note: string
  image: string
  floatImage: string
  imageAlt: string
  liveUrl?: string
  caseStudy: {
    overview: string
    audience: string
    problem: string
    scope: string[]
    challenges: string[]
    solution: string
    architecture: string
    outcome: string
    limitations: string
    learnings: string[]
  }
}

export const projects: Project[] = [
  {
    id: 'vccs',
    index: '01',
    name: 'VCCS',
    fullName: 'Virtual Career Counselling System',
    points: [
      'Designed and engineered the full product, end to end',
      'Fine-tuned Phi-4 for personalised career guidance',
      'Launched live for students at vccs.com.pk',
    ],
    client: 'My Own Product',
    sector: 'EdTech Startup',
    start: '2024',
    end: '2025',
    duration: '1 Year',
    period: '2024 – 2025',
    role: 'Product & Full Stack Engineer',
    statement: 'An AI-powered career and degree guidance platform for students — designed, engineered, and launched end to end.',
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
    floatImage: vccsFloat,
    imageAlt: 'VCCS student dashboard showing a career report with ranked degree matches',
    liveUrl: 'https://vccs.com.pk',
    caseStudy: {
      overview:
        'VCCS was independently built from scratch — owning frontend (Next.js App Router), backend (FastAPI), MongoDB persistence, AI model fine-tuning, testing, and documentation end to end. It launched as a live platform at vccs.com.pk.',
      audience:
        'Intermediate and college students navigating degree and career choices — many visiting a digital career guidance tool for the first time and needing a self-explanatory path.',
      problem:
        'Students lacked a clear path from first visit to personalized recommendations and consultation outcomes. Early flows introduced too many decision points up front, causing drop-off before students completed their assessment.',
      scope: [
        'Public discovery pages designed to build trust before sign-up',
        'Student onboarding flow with academic profiling and goal definition',
        'AI-assisted aptitude assessment and personalized degree recommendations',
        'Consultation-oriented student dashboard with roadmap and report history',
        'WCAG-compliant interface with NextAuth authentication',
      ],
      challenges: [
        'Keeping multi-step guidance intuitive for first-time users unfamiliar with digital assessment tools',
        'Clearly separating discovery, assessment, and report phases so users always know where they stand',
        'Making profiling feel guided and conversational rather than like repetitive form-filling',
      ],
      solution:
        'Structured the entire experience around a single progressive path: lightweight discovery pages that build trust before sign-up, concise profiling steps, an aptitude engine backed by a Phi-4 model fine-tuned on the O*NET occupational dataset, and a clear report dashboard highlighting the next concrete step.',
      architecture:
        'Next.js App Router frontend with Tailwind CSS and NextAuth authentication, FastAPI backend with MongoDB persistence, and a Phi-4 model fine-tuned on O*NET occupational data. Public and authenticated states share reusable layout primitives.',
      outcome:
        'Launched publicly at vccs.com.pk with a structured onboarding-to-report journey. Students reach actionable degree recommendations with fewer backtracks, and the modular architecture makes extending new career pathways straightforward.',
      limitations:
        'Career guidance platforms require ongoing refinement as regional university programs, labor market trends, and recommendation logic evolve.',
      learnings: [
        'Guidance products win on clarity of the next step, not feature density.',
        'Clear transitions between onboarding, testing, and report phases keep first-time users confident.',
        'Removing decisions that do not directly serve the student outcome improves completion rates.',
      ],
    },
  },
  {
    id: 'timesheet',
    index: '02',
    name: 'Timesheet',
    fullName: 'Multi-Role Timesheet & Approval ERP',
    points: [
      'Removed large-table lag with virtualization',
      'One source of truth for every approval status',
      'Shipped Express REST endpoints that unblocked sprints',
    ],
    client: 'MindsTek AI',
    sector: 'Enterprise SaaS',
    start: 'Sep 2025',
    end: 'Jan 2026',
    duration: '5 Months',
    period: 'Sep 2025 – Jan 2026',
    role: 'MERN Stack Developer',
    statement: 'A multi-role ERP for timesheets, approvals, and reporting that replaced spreadsheet tracking with one structured queue.',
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
    floatImage: timesheetFloat,
    imageAlt: 'Timesheet approval table with an approval drawer open on the right',
    caseStudy: {
      overview:
        'Built as part of ERP-style delivery at Minds Tek AI Corporation, covering timesheet submissions, multi-step approvals, dashboards, contracts, and reporting across internal teams inside one operational platform.',
      audience:
        'Employees submitting weekly hours, reviewers clearing pending approval queues, and managers tracking utilization and operational reports.',
      problem:
        'Manual, spreadsheet-heavy timesheet tracking slowed approvals, hid pending items across emails and shared sheets, and left managers without reliable reporting across periods and teams.',
      scope: [
        'Employee draft and submission workflows with validation',
        'Single structured reviewer queue for pending, revised, and approved timesheets',
        'Role-based dashboards showing each user only what matters to their job',
        'Virtualized, filterable manager reporting tables built for high row counts',
        'Node.js / Express REST endpoints and MySQL data integrity fixes',
      ],
      challenges: [
        'Representing draft, submitted, needs-revision, rejected, and approved states clearly without UI noise',
        'Eliminating rendering bottlenecks on data-heavy ERP tables with thousands of rows',
        'Supporting manager analytics without cluttering day-to-day operational screens',
      ],
      solution:
        'Treated the approval lifecycle as a finite state machine so every UI action and badge derives from one authoritative status field rather than scattered boolean flags. Migrated the table layer to TanStack Table with virtualization and infinite scroll, standardized forms on React Hook Form, and shipped supporting Express/MySQL fixes to keep sprints moving.',
      architecture:
        'React and TypeScript workflow frontend with Tailwind CSS, TanStack Table (virtualized), and React Hook Form, paired with Node.js / Express REST APIs and MySQL data layers. Client repositories remain private under NDA.',
      outcome:
        'Replaced spreadsheet chasing with a unified reviewer queue, reduced approval round-trips, kept large operational tables fast at scale, and established reusable patterns carried over to sibling ERP modules.',
      limitations:
        'Approval chains mirror real business rules; complex edge cases like delegations, partial approvals, and retroactive edits require tight coordination with operations stakeholders.',
      learnings: [
        'Treating approval status as one authoritative state eliminates scattered UI edge-case bugs.',
        'Reporting belongs inside the workflow from day one rather than bolted on afterward.',
        'Strict role separation in the interface makes every user faster without sacrificing control.',
      ],
    },
  },
  {
    id: 'worker-connect',
    index: '03',
    name: 'Worker Connect',
    fullName: 'NYC Government Workforce Platform',
    points: [
      'Shipped production React modules from sprint one',
      'Reverse-engineered legacy patterns to prevent regressions',
      'Made role-based coordinator screens predictable',
    ],
    client: 'NYC OTI',
    sector: 'Government Sector',
    start: 'Feb 2026',
    end: 'May 2026',
    duration: '4 Months',
    period: 'Feb 2026 – May 2026',
    role: 'Java & JavaScript Developer',
    statement: 'Migrating a live New York City government workforce platform from Java to React, module by module, with zero downtime.',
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
    floatImage: workerFloat,
    imageAlt: 'WorkerConnect case management screen with a worker profile and status stepper',
    caseStudy: {
      overview:
        'Contributed as a contract Frontend Engineer with the NYC Office of Technology & Innovation (NYC OTI), helping migrate WorkerConnect — a live New York City government workforce platform — from legacy Java to React.',
      audience:
        'Municipal workforce coordinators, supervisors, and operations administrators who depend on screen stability and predictable workflows every day.',
      problem:
        'A live government platform relied on aging Java modules with accumulated technical debt. Modernization had to happen incrementally without disrupting active business rules or daily municipal operations.',
      scope: [
        'Rebuilding assigned operational modules from Java into modern React.js',
        'Integrating rebuilt screens cleanly with existing enterprise backend REST APIs',
        'Debugging production issues and stabilizing inconsistent API response handling',
        'Delivering ticket-scoped updates inside an active Agile release cycle',
      ],
      challenges: [
        'Shipping production-ready modules from the very first sprint despite minimal onboarding',
        'Reverse-engineering undocumented legacy enterprise rules and screen behaviors accurately',
        'Improving API reliability and error states without breaking established operational workflows',
      ],
      solution:
        'Independently mapped legacy module behavior and API contracts before rewriting each screen, kept every PR tightly scoped to approved tickets to control blast radius, and strengthened client-side data handling and state predictability.',
      architecture:
        'Production React.js frontend integrated with existing NYC government REST APIs, delivered under strict ticket-scoped regression testing. Source repositories remain private per government NDA.',
      outcome:
        'Delivered modernized React modules directly into live New York City operations from sprint one with zero downtime or workflow regressions.',
      limitations:
        'Mission-critical public-sector platforms demand disciplined regression testing and conservative release scoping, limiting sweeping architectural rewrites.',
      learnings: [
        'Product thinking is just as critical during migrations and maintenance as in greenfield builds.',
        'Predictability and regression discipline build real trust on mission-critical teams.',
        'Small workflow stability fixes create outsized daily value for operational users.',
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
  {
    degree: 'Diploma of Associate Engineering (DAE)',
    school: 'Information Technology · Three-Year Diploma',
    period: 'Completed 2021',
    status: 'Completed',
    detail: 'A three-year technical diploma in information technology — the hands-on foundation for everything that followed.',
  },
]

export const faqs = [
  {
    q: 'Do You Work Remotely With International Teams?',
    a: "Yes. I work fully remotely from Pakistan (UTC+5) and have shipped with teams in New York and Vancouver, with clear async updates and overlap for calls.",
  },
  {
    q: 'What Kind of Products Do You Build Best?',
    a: 'Workflow-driven business software: SaaS platforms, internal tools, multi-role dashboards and reporting, where real rules and data meet one clear interface.',
  },
  {
    q: 'Which Technologies Do You Use?',
    a: 'React and Next.js, Node.js and FastAPI, MongoDB or MySQL, all in TypeScript with Tailwind CSS, deployed on Vercel.',
  },
  {
    q: 'Do You Take Freelance or Contract Projects?',
    a: "Yes, freelance, contract and full-time. Send a short note on what you're building and I'll reply personally.",
  },
]
