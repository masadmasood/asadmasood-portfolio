import type { ProcessStep } from '@/types/content'

/** The four stages shown on the My Process curve, in order. */
export const processSteps: ProcessStep[] = [
  {
    title: 'Understand',
    body: 'Clarify the problem, real user workflows, and scope before writing a line of code.',
  },
  {
    title: 'Prototype',
    body: 'Map interactions, states, and layouts early so the product logic is validated fast.',
  },
  {
    title: 'Build',
    body: 'Engineer clean interfaces, APIs, and data layers with real edge cases handled.',
  },
  {
    title: 'Deliver',
    body: 'Launch reliably to production, monitor real usage, and refine what matters.',
  },
]
