import type { Faq } from '@/types/content'

export const faqs: Faq[] = [
  {
    question: 'Do You Work Remotely With International Teams?',
    answer:
      'Yes. I work fully remotely from Pakistan (UTC+5) and have shipped with teams in New York and Vancouver, with clear async updates and overlap for calls.',
  },
  {
    question: 'What Kind of Products Do You Build Best?',
    answer:
      'Workflow-driven business software: SaaS platforms, internal tools, multi-role dashboards and reporting, where real rules and data meet one clear interface.',
  },
  {
    question: 'Which Technologies Do You Use?',
    answer: 'React and Next.js, Node.js and FastAPI, MongoDB or MySQL, all in TypeScript with Tailwind CSS, deployed on Vercel.',
  },
  {
    question: 'Do You Take Freelance or Contract Projects?',
    answer: "Yes, freelance, contract and full-time. Send a short note on what you're building and I'll reply personally.",
    cta: { label: 'Start a conversation', href: '#contact' },
  },
]
