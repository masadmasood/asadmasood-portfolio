import type { Project } from '@/types/content'

export const projects: Project[] = [
  {
    slug: 'vccs',
    index: '01',
    name: 'VCCS',
    fullName: 'Virtual Career Counselling System',
    points: [
      'Designed and engineered the full product, end to end',
      'Fine-tuned Phi-4 for personalised career guidance',
      'Launched live for students at vccs.com.pk',
    ],
    client: 'My Own Product',
    isOwnProduct: true,
    sector: 'EdTech Startup',
    start: '2024',
    end: '2025',
    duration: '1 Year',
    period: '2024 – 2025',
    role: 'Product & Full Stack Engineer',
    statement: 'An AI-powered career and degree guidance platform for students — designed, engineered, and launched end to end.',
    stack: 'Next.js · FastAPI · MongoDB · NextAuth · Phi-4 · Tailwind CSS',
    note: { text: 'Live at vccs.com.pk', icon: 'globe' },
    visuals: {
      desktop: 'Illustrative VCCS student dashboard in slate and white with stat cards, an aptitude bar chart and a match-score area chart',
      detail: 'Illustrative VCCS career report with an interest profile, ranked degree recommendations and a skill-readiness chart',
      mobile: 'Illustrative VCCS report on a phone with an overall fit score, a progress chart and top degree matches',
      detailCaption: 'Career report: interests, ranked degrees and readiness, explained in one calm, readable page.',
    },
    liveUrl: 'https://vccs.com.pk',
    identity: {
      palette: { accent: '#1e293b', soft: '#64748b', tint: '#f1f5f9', deep: '#0f172a', tone: 'dark' },
      heroImage: {
        src: '/images/case-studies/vccs.avif',
        width: 1536,
        height: 864,
        alt: 'A quiet university library atrium with tall concrete arches in soft slate light',
      },
      kicker: 'From uncertainty to a confident degree choice',
      story: {
        mode: 'journey',
        title: 'One Student, Five Moments',
        lead: 'Follow a student through VCCS. Each step changes what the product shows, from first visit to a booked consultation.',
      },
      hotspots: [
        { x: 60, y: 11, title: 'The answer first', body: 'Overall fit and the student’s context lead the report, before any detail.' },
        { x: 36, y: 42, title: 'Explainable interests', body: 'Six RIASEC areas as simple bars, so students see why a field fits them.' },
        { x: 78, y: 42, title: 'Ranked, not overwhelming', body: 'Five degrees, ordered by fit, each with its field and a single score.' },
        { x: 56, y: 84, title: 'Progress that motivates', body: 'Practice results as a gentle area chart that shows readiness over time.' },
      ],
    },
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
        'Aptitude assessment powered by a fine-tuned Phi-4 model',
        'Ranked degree recommendations with reasons for each match',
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
      flow: {
        steps: [
          { title: 'Discover', detail: 'Public pages explain the method and build trust before sign-up.' },
          { title: 'Profile', detail: 'Academic background and goals, captured in short guided steps.' },
          { title: 'Assess', detail: 'An AI-assisted aptitude and interest assessment.' },
          { title: 'Report', detail: 'Ranked degree matches with the reasoning behind each.' },
          { title: 'Consult', detail: 'A roadmap and consultation to turn the report into action.' },
        ],
      },
      layers: [
        {
          name: 'Interface',
          items: ['Next.js App Router', 'Tailwind CSS', 'NextAuth'],
          role: 'Public pages, guided onboarding and the signed-in dashboard, with sessions handled by NextAuth.',
        },
        {
          name: 'Services',
          items: ['FastAPI', 'REST endpoints', 'Assessment scoring'],
          role: 'FastAPI scores each assessment and serves results to the interface over REST.',
        },
        {
          name: 'Data & AI',
          items: ['MongoDB', 'Phi-4 (fine-tuned)', 'O*NET dataset'],
          role: 'MongoDB stores profiles and reports; a Phi-4 model fine-tuned on O*NET turns answers into ranked degree matches.',
        },
      ],
    },
  },
  {
    slug: 'timesheet',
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
    stack: 'React · TypeScript · TanStack Table · React Hook Form · Node.js · Express · MySQL',
    note: { text: 'One approval status drives every screen', icon: 'workflow' },
    visuals: {
      desktop: 'Illustrative Timesheet approvals table with a red sidebar, daily hours per employee and inline approve or reject actions',
      detail: 'Illustrative weekly timesheet grid with project rows, daily totals and an inline policy warning',
      mobile: 'Illustrative mobile timesheet with a red header, a day-by-day hours table and a submit action',
      detailCaption: 'Weekly entry: a project-by-day grid where gaps are flagged before submission, not after a rejection.',
    },
    identity: {
      palette: { accent: '#d7263d', soft: '#f08a97', tint: '#fff1f2', deep: '#111111', tone: 'light' },
      heroImage: {
        src: '/images/case-studies/timesheet.avif',
        width: 1536,
        height: 864,
        alt: 'A bright white desk with a red mug and the grid-like shadow of window blinds',
      },
      kicker: 'Spreadsheet chaos, replaced by one approval queue',
      story: {
        mode: 'lifecycle',
        title: 'Run the Approval Lifecycle',
        lead: 'One status drives every screen. Push a timesheet through the real workflow and watch the queue, the row and the audit trail respond.',
        actions: [
          { label: 'Submit timesheet', from: 0, to: 1, log: 'Emma submitted 37.5 hours for review' },
          { label: 'Request changes', from: 1, to: 2, log: 'Hannah requested changes: Wednesday below policy' },
          { label: 'Resubmit', from: 2, to: 1, log: 'Emma added a note and resubmitted' },
          { label: 'Approve', from: 1, to: 3, log: 'Hannah approved the timesheet; it is now locked' },
        ],
      },
      hotspots: [
        { x: 52, y: 27, title: 'Project-by-day grid', body: 'Hours entered like a spreadsheet, but validated as they are typed.' },
        { x: 60, y: 55, title: 'Live daily totals', body: 'Short days turn red immediately, long before an approver sees them.' },
        { x: 46, y: 70, title: 'Policy check', body: 'Rules are explained in plain language with the fix right next to them.' },
        { x: 90, y: 94, title: 'One clear action', body: 'Save or submit; the status changes once and every role sees it.' },
      ],
    },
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
        'Node.js and Express REST endpoints for timesheet workflows',
        'MySQL fixes to keep approval status and reporting data consistent',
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
      flow: {
        steps: [
          { title: 'Draft', detail: 'Employees log hours with inline validation.' },
          { title: 'Submitted', detail: 'The timesheet enters a single reviewer queue.' },
          { title: 'Needs Revision', detail: 'Returned with notes, corrected and resubmitted.' },
          { title: 'Approved', detail: 'Locked, then flows straight into reporting.' },
        ],
      },
      layers: [
        {
          name: 'Interface',
          items: ['React + TypeScript', 'TanStack Table (virtualized)', 'React Hook Form'],
          role: 'Typed React screens for each role, with virtualized tables and validated entry forms.',
        },
        {
          name: 'Services',
          items: ['Node.js', 'Express REST APIs', 'Role-based access'],
          role: 'Express APIs enforce who can submit, review and approve, and move timesheets between states.',
        },
        {
          name: 'Data',
          items: ['MySQL', 'Single approval status', 'Reporting queries'],
          role: 'One status column in MySQL drives every screen, so reports always match the approval queue.',
        },
      ],
    },
  },
  {
    slug: 'worker-connect',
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
    stack: 'React · TypeScript · Enterprise REST APIs · Role-Based Workflows',
    note: { text: 'Zero disruption to live operations', icon: 'shield' },
    visuals: {
      desktop: 'Illustrative Worker Connect portal home with a government masthead, a prominent search and service links',
      detail: 'Illustrative Worker Connect search results with filters and plain, accessible listings',
      mobile: 'Illustrative Worker Connect mobile portal with search, a service notice and service links',
      detailCaption: 'Search results: filters on the left, clear listings on the right; familiar, accessible and official.',
    },
    identity: {
      palette: { accent: '#162e51', soft: '#005ea2', tint: '#e7f2f8', deep: '#0b1a30', tone: 'dark' },
      heroImage: {
        src: '/images/case-studies/worker-connect.avif',
        width: 1536,
        height: 864,
        alt: 'A civic plaza at blue hour in front of a columned public building and a city skyline',
      },
      kicker: 'A public service rebuilt while residents kept using it',
      story: {
        mode: 'migration',
        title: 'Legacy In, React Out',
        lead: 'Drag across the screen to compare a legacy Java page with its rebuilt React module. Every module went through the same careful path.',
        legacyLabel: 'Legacy Java',
        modernLabel: 'Rebuilt in React',
        modules: ['Search & listings', 'Applications', 'Service directory', 'Profiles', 'Notifications', 'Reporting'],
        boardTitle: 'Module by Module',
        boardNote: 'Every module followed the same five steps, one ticket at a time, so live operations never paused.',
      },
      hotspots: [
        { x: 24, y: 18, title: 'Familiar navigation', body: 'A government masthead and plain primary navigation residents already trust.' },
        { x: 42, y: 30, title: 'Search first', body: 'What and where, side by side, with one obvious action.' },
        { x: 11, y: 52, title: 'Plain filters', body: 'Large checkboxes and clear groups that work with a keyboard and screen reader.' },
        { x: 55, y: 58, title: 'Accessible listings', body: 'Underlined titles, readable metadata and tags instead of dense cards.' },
      ],
    },
    caseStudy: {
      overview:
        'Contributed as a contract Frontend Engineer with the NYC Office of Technology & Innovation (NYC OTI), helping migrate WorkerConnect — a live New York City government workforce platform — from legacy Java to React.',
      audience:
        'Municipal workforce coordinators, supervisors, and operations administrators who depend on screen stability and predictable workflows every day.',
      problem:
        'A live government platform relied on aging Java modules with accumulated technical debt. Modernization had to happen incrementally without disrupting active business rules or daily municipal operations.',
      scope: [
        'Mapping legacy Java workflows and the business rules behind them',
        'Rebuilding assigned operational modules from Java into modern React.js',
        'Integrating rebuilt screens cleanly with existing enterprise backend REST APIs',
        'Debugging production issues and stabilizing inconsistent API response handling',
        'Regression testing rebuilt modules against the original screens',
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
      flow: {
        steps: [
          { title: 'Map', detail: 'Document legacy Java behaviour and business rules.' },
          { title: 'Contract', detail: 'Confirm REST API contracts and edge cases.' },
          { title: 'Rebuild', detail: 'Recreate the module in React, scoped to its ticket.' },
          { title: 'Verify', detail: 'Regression-test against the legacy behaviour.' },
          { title: 'Release', detail: 'Ship into live operations with zero downtime.' },
        ],
      },
      layers: [
        {
          name: 'Interface',
          items: ['React modules', 'TypeScript', 'Role-based screens'],
          role: 'Each legacy screen rebuilt as a React module that keeps the role-based flow residents already know.',
        },
        {
          name: 'Integration',
          items: ['Enterprise REST APIs', 'Response handling', 'Error states'],
          role: 'The new modules talk to the existing enterprise APIs, with consistent response handling and clear error states.',
        },
        {
          name: 'Delivery',
          items: ['Ticket-scoped PRs', 'Regression testing', 'Agile releases'],
          role: 'Small, ticket-scoped pull requests, regression-tested against legacy behaviour and released each sprint.',
        },
      ],
    },
  },
]

export const getProject = (slug: string): Project | undefined => projects.find((project) => project.slug === slug)

export const getNextProject = (slug: string): Project => {
  const index = projects.findIndex((project) => project.slug === slug)
  const next = projects[(index + 1) % projects.length]
  if (!next) throw new Error('No projects configured')
  return next
}
