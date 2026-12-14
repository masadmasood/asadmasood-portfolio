import type { Project } from '@/types/content'

export const exampleMatches = [
  {
    name: 'Software Engineering',
    score: 94,
    interest: 'Building apps',
    question: 'How often would I work with a team to design, build and test a real app?',
  },
  {
    name: 'Data Science',
    score: 89,
    interest: 'Finding patterns',
    question: 'How much time would I spend writing code compared with studying statistics?',
  },
  {
    name: 'Computer Science',
    score: 87,
    interest: 'Solving logic problems',
    question: 'Could I explore algorithms and still choose courses in app development?',
  },
]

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
      kicker: 'AI career guidance',
      story: {
        mode: 'journey',
        actionLabel: 'Explore the student journey',
        title: 'From a first visit to a shortlist',
        lead: 'Explore the five decisions a student makes along the way. The screens use a fictional student profile.',
        steps: [
          {
            title: 'Discover',
            detail:
              'Before asking for an account, I explain what the assessment covers, how long it takes and what the student will get back.',
          },
          {
            title: 'Profile',
            detail: 'A short sequence captures the student’s academic background and goals. Each prompt gives context for the next.',
          },
          {
            title: 'Assess',
            detail: 'Interest questions describe familiar activities. A running count makes it clear how much of the assessment remains.',
          },
          {
            title: 'Report',
            detail: 'Students see their strongest degree matches first. They can then compare the interests behind each recommendation.',
          },
          {
            title: 'Consult',
            detail:
              'The report stays in the dashboard. Students can bring it into a conversation with a counsellor and plan their next steps.',
          },
        ],
        report: {
          title: 'What does a 94% match mean?',
          detail:
            'The score reflects how closely a degree fits Ayesha’s answers. It doesn’t predict her chances of success. Her top two matches are only five points apart, so the report keeps both in view for her conversation with a counsellor.',
        },
        architecture: 'How an answer becomes a recommendation',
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
    caseStudy: {
      deck: 'I built the Virtual Career Counselling System to help students compare degree options and understand why each one might fit.',
      headline: 'What if you don’t know what to study yet?',
      problem:
        'For students finishing college, deciding what to study can come before they know which careers exist. The first version of VCCS added to that uncertainty by asking them to make too many choices before they could start.',
      overview:
        'I designed a single route through the assessment. Students could preview the process, answer questions in stages and leave with a ranked list to discuss with a counsellor. I built the interface, trained the recommendation model and took the product live.',
      result: 'A starting point for a real conversation',
      outcome:
        'VCCS launched publicly at vccs.com.pk. Students can now complete an assessment, revisit a report and book a consultation without having to piece together guidance from separate tools.',
      reflection:
        'A match score is only useful if a student can question it. My next priority would be to keep programme options current as universities change their offerings.',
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
    client: 'Minds Tek AI',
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
      kicker: 'Workforce operations',
      story: {
        mode: 'lifecycle',
        actionLabel: 'Try the approval workflow',
        title: 'Follow one week of work',
        lead: 'Submit Emma’s hours, then take the reviewer’s seat. Request a correction or approve the week and watch the same record change for both roles.',
        roles: [
          {
            role: 'Employee',
            before: 'Send a sheet and wait for a reply.',
            after: 'Check daily totals, submit once and see any revision notes alongside the entry.',
          },
          {
            role: 'Reviewer',
            before: 'Find the latest version in an email thread.',
            after: 'Work through one queue of pending and resubmitted weeks, with changes attached.',
          },
          {
            role: 'Manager',
            before: 'Reconcile separate files before reporting.',
            after: 'Filter approved hours by period and team without interrupting daily reviews.',
          },
        ],
        actions: [
          { label: 'Submit timesheet', from: 0, to: 1, log: 'Emma submitted 37.5 hours for review' },
          { label: 'Request changes', from: 1, to: 2, log: 'Hannah requested changes: Wednesday below policy' },
          { label: 'Resubmit', from: 2, to: 1, log: 'Emma added a note and resubmitted' },
          { label: 'Approve', from: 1, to: 3, log: 'Hannah approved the timesheet; it is now locked' },
        ],
        steps: [
          { title: 'Draft', detail: 'Emma enters her hours for the week.' },
          { title: 'In review', detail: 'Hannah can approve or return the entry.' },
          { title: 'Revision', detail: 'Emma can explain the short day and resubmit.' },
          { title: 'Approved', detail: 'The week is locked and included in reports.' },
        ],
        performance: [
          {
            title: 'Render only the visible rows',
            detail:
              'Manager reports could contain thousands of entries. I paired TanStack Table with virtualisation and infinite scroll so the browser only had to draw the rows around the viewport.',
          },
          {
            title: 'Keep the queue and reports in sync',
            detail:
              'I validated entries with React Hook Form and enforced role permissions in Express. Both the reviewer queue and the reporting queries read the same status column in MySQL.',
          },
        ],
      },
    },
    caseStudy: {
      deck: 'A weekly approval system that brings time entry, review and reporting into one shared record.',
      headline: 'Three teams, three versions of the same week.',
      problem:
        'An employee could correct a spreadsheet while a reviewer still had the original open. Managers had to work out which file to trust before they could report on hours.',
      overview:
        'At Minds Tek AI, I mapped what each role needed to decide. I built the workflow as a state machine: one status determines who can act and what they can do next.',
      result: 'One status across the ERP',
      outcome:
        'A shared queue replaced spreadsheet handoffs. Reviewers can follow corrections on the original entry, and managers can work with large reports without the lag of rendering every row.',
      reflection:
        'A returned week is not a rejected week. Making that distinction explicit helped me design reusable approval patterns for other ERP modules. Delegation and retroactive edits still need their own business rules.',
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
      kicker: 'Public service migration',
      story: {
        mode: 'migration',
        actionLabel: 'Compare both versions',
        title: 'The same case, before and after',
        lead: 'Drag the divider to compare a case search. The layout changes, but the case IDs, names and statuses must agree.',
        legacyLabel: 'Legacy Java',
        modernLabel: 'React rebuild',
        checks: [
          {
            title: 'Records',
            detail: 'Does the same search return the same case IDs, names and statuses?',
            example: 'Search for 10418. Both screens should show Priya N., the Training programme and a status of Review.',
          },
          {
            title: 'Permissions',
            detail: 'Can a coordinator change only the records their role allows?',
            example: 'Open a read-only case as a coordinator. If the Java screen only allows viewing, the React screen must not offer Edit.',
          },
          {
            title: 'Edge cases',
            detail: 'Can the user tell an empty search result from a failed request?',
            example: 'Search for an unknown ID, then repeat with the service unavailable. Only the first result should say “No cases found”.',
          },
        ],
        boardTitle: 'A release plan for one module at a time',
        boardNote:
          'I used the existing Java screen as a reference for every ticket. The same sequence kept each change small enough to review, test and release within a sprint.',
        steps: [
          {
            title: 'Trace the existing behaviour',
            detail:
              'I followed the Java flow for each user role and recorded the fields, permissions and business rules that weren’t documented.',
          },
          {
            title: 'Check the API contract',
            detail:
              'I traced the responses behind each state, including empty results and unexpected data, before deciding what the React screen should render.',
          },
          {
            title: 'Rebuild within the ticket',
            detail:
              'I translated the assigned behaviour into typed React components. Unrelated screens and the enterprise REST services stayed in place.',
          },
          {
            title: 'Test for parity',
            detail:
              'I replayed the original steps against both versions and checked the resulting records, available actions and error handling.',
          },
          {
            title: 'Release and repeat',
            detail: 'Small pull requests let the team review a single change and release it alongside the modules still running on Java.',
          },
        ],
      },
    },
    caseStudy: {
      deck: 'Moving a live New York City workforce platform from Java to React without interrupting daily operations.',
      headline: 'The service had to stay open.',
      problem:
        'Coordinators and supervisors relied on Worker Connect every day. Even a small change to a role permission or a search result could stop someone from completing a case.',
      overview:
        'I joined the NYC Office of Technology & Innovation on contract. My job was to rebuild assigned modules while preserving the business rules embedded in the old Java screens. With little onboarding, I had to learn those rules from the running product.',
      result: 'In production from the first sprint',
      outcome:
        'The team released my React modules into live city operations without downtime or workflow regressions. Coordinators could continue their work while the migration progressed.',
      reflection:
        'The most valuable work was often invisible: handling an inconsistent response, retaining a familiar action or spotting a permission difference before release. Those checks mattered more than redesigning every screen.',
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
