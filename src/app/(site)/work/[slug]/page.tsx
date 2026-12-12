import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProject, projects } from '@/data/projects'
import { routes } from '@/lib/routes'
import { pageMetadata } from '@/lib/seo'
import CaseStudy from '@/components/sections/case-study'

type Props = { params: Promise<{ slug: string }> }

// only the projects in `src/data` exist; anything else is a 404
export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  return pageMetadata({
    title: `${project.name}: ${project.fullName}`,
    description: `${project.statement} Case study by Asad Masood.`,
    path: routes.project(project.slug),
  })
}

export default async function CaseStudyPage({ params }: Props) {
  const project = getProject((await params).slug)
  if (!project) notFound()
  return <CaseStudy project={project} />
}
