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

type StoryStep = { title: string; detail: string }

type Story = { title: string; lead: string; steps: StoryStep[]; actionLabel: string }
export type CaseStory = Story &
  (
    | { mode: 'journey'; report: StoryStep; architecture: string; layers: Array<{ name: string; items: string[]; role: string }> }
    | {
        mode: 'lifecycle'
        roles: Array<{ role: string; before: string; after: string }>
        actions: Array<{ label: string; from: number; to: number; log: string }>
        performance: StoryStep[]
      }
    | {
        mode: 'migration'
        checks: Array<StoryStep & { example: string }>
        legacyLabel: string
        modernLabel: string
        boardTitle: string
        boardNote: string
      }
  )

type CaseIdentity = {
  palette: { accent: string; soft: string; tint: string; deep: string; tone: 'dark' | 'light' }
  heroImage: ImageAsset
  kicker: string
  story: CaseStory
}

type CaseStudy = {
  deck: string
  headline: string
  problem: string
  overview: string
  result: string
  outcome: string
  reflection: string
}

type ProjectVisuals = {
  desktop: string
  detail: string
  mobile: string
  detailCaption: string
}

export type ProjectNoteIcon = 'globe' | 'workflow' | 'shield'

export type Project = {
  slug: string
  index: string
  name: string
  fullName: string
  client: string
  isOwnProduct?: boolean
  sector: string
  start: string
  end: string
  duration: string
  period: string
  role: string
  statement: string
  points: string[]
  stack: string
  note: { text: string; icon: ProjectNoteIcon }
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
