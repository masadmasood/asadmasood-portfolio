import { ArrowRight, BriefcaseBusiness, ClipboardCheck, ChartNoAxesCombined } from 'lucide-react'
import type { Project } from '@/types/content'
import Reveal from '@/components/ui/reveal'
import { cn } from '@/lib/cn'

const roles = [BriefcaseBusiness, ClipboardCheck, ChartNoAxesCombined]

export default function CaseOverview({ project }: { project: Project }) {
  const { headline, problem, overview } = project.caseStudy
  const { story } = project.identity
  const civic = story.mode === 'migration'
  return (
    <section id="overview" data-chapter="Brief" aria-labelledby="brief-title" className="cs-chapter cs-section">
      <div className="wrapper">
        <div className={cn('grid gap-7 md:gap-12', civic ? 'md:grid-cols-[1fr_2fr]' : 'md:grid-cols-2')}>
          <div>
            <p className="cs-eyebrow cs-chapter-eyebrow">
              {civic ? 'The constraint' : story.mode === 'journey' ? 'The question' : 'The handoff'}
            </p>
            <h2 id="brief-title" className="section-title mt-5 max-w-[21ch]">
              {headline}
            </h2>
          </div>
          <Reveal className={cn('cs-copy space-y-4', civic && 'lg:columns-2 lg:gap-10 lg:space-y-0 lg:[&>p]:break-inside-avoid')}>
            <p>{problem}</p>
            <p>{overview}</p>
          </Reveal>
        </div>
        {story.mode === 'lifecycle' && (
          <section id="roles" data-chapter="Roles" aria-labelledby="roles-title" className="cs-chapter mt-12 md:mt-16">
            <h3 id="roles-title" className="cs-eyebrow cs-chapter-eyebrow mb-5">
              What changed for each role
            </h3>
            <div className="border-b border-line md:border-t">
              <div className="cs-role-row hidden py-4 text-xs font-bold tracking-widest text-muted uppercase md:grid">
                <span>Role</span>
                <span>Spreadsheet</span>
                <span />
                <span className="text-[var(--cs-accent)]">Timesheet ERP</span>
              </div>
              {story.roles.map(({ role, before, after }, index) => {
                const Icon = roles[index]!
                return (
                  <div key={role} className="cs-role-row grid gap-y-3 border-t border-line py-6 text-base leading-relaxed text-slate">
                    <h4 className="flex items-center gap-3 text-lg font-bold text-navy">
                      <Icon size={20} aria-hidden />
                      {role}
                    </h4>
                    <p>
                      <strong className="md:hidden">Before: </strong>
                      {before}
                    </p>
                    <ArrowRight className="hidden text-[var(--cs-accent)] md:block" size={19} aria-hidden />
                    <p className="font-medium text-navy">
                      <strong className="md:hidden">After: </strong>
                      {after}
                    </p>
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </div>
    </section>
  )
}
