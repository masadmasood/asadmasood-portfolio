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

export type SectionId = 'top' | 'work' | 'process' | 'about' | 'experience' | 'faq'

export type NavLink = {
  id: SectionId
  label: string
}

/** A numbered annotation pinned to the detail screen, in % of the screen's width and height. */
export type Hotspot = { x: number; y: number; title: string; body: string }

/** How a case study tells its story; each mode has its own interactive centrepiece. */
export type CaseStory =
  | { mode: 'journey'; title: string; lead: string }
  | {
      mode: 'lifecycle'
      title: string
      lead: string
      /** Reviewer and employee actions that move the timesheet between the flow steps. */
      actions: Array<{ label: string; from: number; to: number; log: string }>
    }
  | {
      mode: 'migration'
      title: string
      lead: string
      legacyLabel: string
      modernLabel: string
      modules: string[]
      boardTitle: string
      boardNote: string
    }

/** Visual identity of a case study page. */
export type CaseIdentity = {
  /** Brand colours of the product, used across its case study. */
  palette: { accent: string; soft: string; tint: string; deep: string; tone: 'dark' | 'light' }
  heroImage: ImageAsset
  /** Short line shown above the title in the hero. */
  kicker: string
  story: CaseStory
  hotspots: Hotspot[]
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
  layers: Array<{ name: string; items: string[]; role: string }>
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
  identity: CaseIdentity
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
}
