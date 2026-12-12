/** Shapes of the portfolio content supplied by `src/data`. */

export type ImageAsset = {
  src: string
  width: number
  height: number
  alt: string
}

export type ExternalLink = {
  label: string
  href: string
}

export type SectionId = 'top' | 'work' | 'process' | 'about' | 'experience' | 'faq' | 'contact'

export type NavLink = {
  id: SectionId
  label: string
}

export type CaseStudy = {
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
  /** The core journey or lifecycle, drawn as a numbered flow. */
  flow: { title: string; steps: Array<{ title: string; detail: string }> }
  /** System layers, drawn as an architecture diagram. */
  layers: Array<{ name: string; items: string[] }>
}

/** Accessible descriptions and captions for the illustrative (non-screenshot) device visuals. */
export type ProjectVisuals = {
  desktop: string
  detail: string
  mobile: string
  /** Caption under the detail screen in the case study gallery. */
  detailCaption: string
  mobileCaption: string
}

export type ProjectNoteIcon = 'globe' | 'workflow' | 'shield'

export type Project = {
  slug: string
  index: string
  name: string
  fullName: string
  client: string
  /** Shown as "My own product" instead of "Built for …" when true. */
  isOwnProduct?: boolean
  sector: string
  start: string
  end: string
  duration: string
  period: string
  role: string
  statement: string
  /** Three short outcomes shown on the homepage scene. */
  points: string[]
  stack: string
  note: { text: string; icon: ProjectNoteIcon }
  /** Illustrative interface recreations shown in device frames (no real screenshots: NDA). */
  visuals: ProjectVisuals
  liveUrl?: string
  caseStudy: CaseStudy
}

export type ProcessStep = {
  title: string
  body: string
}

export type ExperienceItem = {
  period: string
  role: string
  org: string
  place: string
  body: string
}

export type EducationItem = {
  degree: string
  school: string
  period: string
  status: string
  detail: string
}

export type Faq = {
  question: string
  answer: string
  /** Optional in-page link shown under the answer. */
  cta?: { label: string; href: string }
}
