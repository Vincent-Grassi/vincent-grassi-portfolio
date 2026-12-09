import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { featuredProjects } from '../../data/projects'
import { ProjectPreview } from '../../components/illustrations/ProjectPreview'
import { ContentText } from '../../components/ui/ContentText'
import { Reveal } from '../../components/ui/Reveal'
import { Section, SectionHeading } from '../../components/ui/Section'
import { ExternalTextLink, TextLink } from '../../components/ui/TextLink'
import { projectCardTitle } from '../../lib/project'
import type { Project } from '../../types/content'

function ProjectMeta({ project }: { project: Project }) {
  return (
    <p className="annotation">
      <ContentText value={project.category} />
      <span aria-hidden="true"> · </span>
      <ContentText value={project.year} />
    </p>
  )
}

function ProjectTitle({
  project,
  large,
  stretchedTo,
}: {
  project: Project
  large?: boolean
  /** Makes the title a link whose hit area covers the whole (relative) card. */
  stretchedTo?: string
}) {
  const content = (
    <>
      <ContentText value={projectCardTitle(project)} />
      <ArrowUpRight
        size={large ? 18 : 16}
        strokeWidth={1.5}
        aria-hidden="true"
        className="mt-0.5 shrink-0 -translate-x-1 translate-y-1 text-crimson opacity-0 transition duration-300 ease-editorial group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      />
    </>
  )
  const inner = 'inline-flex items-start gap-2'

  return (
    <h3
      className={
        large
          ? 'text-title mt-1.5 text-ink'
          : 'mt-1.5 font-serif text-xl leading-tight tracking-tight text-ink'
      }
    >
      {stretchedTo ? (
        <Link to={stretchedTo} className={`${inner} after:absolute after:inset-0`}>
          {content}
        </Link>
      ) : (
        <span className={inner}>{content}</span>
      )}
    </h3>
  )
}

export function SelectedProjects() {
  const [feature, second, third] = featuredProjects

  return (
    <Section id="projects">
      <div className="flex flex-wrap items-end justify-between gap-x-gutter gap-y-4">
        <SectionHeading id="projects">Selected projects</SectionHeading>
        <TextLink to="/projects">All projects</TextLink>
      </div>

      {/* Lead project: wide preview with its description set beside it. */}
      <Reveal className="mt-block">
        <div className="group relative grid gap-x-gutter gap-y-5 lg:grid-cols-12">
          <ProjectPreview
            preview={feature.preview}
            className="aspect-16/10 lg:col-span-6"
          />
          <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-8">
            <ProjectMeta project={feature} />
            <ProjectTitle project={feature} large stretchedTo={`/projects/${feature.slug}`} />
            {feature.cardSubtitle && (
              <p className="mt-1 font-serif text-xl text-muted-deep">{feature.cardSubtitle}</p>
            )}
            <p className="mt-3 max-w-sm text-body text-ink/80">
              <ContentText value={feature.summary} />
            </p>
            {feature.role && (
              <p className="mt-4 text-ui font-medium text-ink">{feature.role}</p>
            )}
            {(feature.featuredTechnologies ?? feature.technologies) && (
              <p className={feature.role ? 'annotation mt-1.5' : 'annotation mt-4'}>
                {(feature.featuredTechnologies ?? feature.technologies)?.join(' · ')}
              </p>
            )}
            {feature.github && (
              <ExternalTextLink
                href={feature.github}
                className="relative z-10 mt-4 self-start"
              >
                GitHub
              </ExternalTextLink>
            )}
          </div>
        </div>
      </Reveal>

      {/* Supporting projects: staggered columns rather than a uniform grid. */}
      <div className="mt-12 grid gap-x-gutter gap-y-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Link to={`/projects/${second.slug}`} className="group block">
            <ProjectPreview preview={second.preview} className="aspect-16/10" />
            <div className="mt-3">
              <ProjectMeta project={second} />
              <ProjectTitle project={second} />
              {second.cardSubtitle && (
                <p className="mt-1 font-serif text-xl text-muted-deep">{second.cardSubtitle}</p>
              )}
              <p className="mt-2 max-w-sm text-body text-ink/80">
                <ContentText value={second.summary} />
              </p>
            </div>
          </Link>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-8 lg:mt-12">
          <Link to={`/projects/${third.slug}`} className="group block">
            <ProjectPreview preview={third.preview} className="aspect-4/3" />
            <div className="mt-3">
              <ProjectMeta project={third} />
              <ProjectTitle project={third} />
              {third.cardSubtitle && (
                <p className="mt-1 font-serif text-xl text-muted-deep">{third.cardSubtitle}</p>
              )}
              <p className="mt-2 max-w-sm text-body text-ink/80">
                <ContentText value={third.summary} />
              </p>
            </div>
          </Link>
        </Reveal>
      </div>
    </Section>
  )
}
