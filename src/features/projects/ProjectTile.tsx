import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'
import { ContentText } from '../../components/ui/ContentText'
import { projectCardTitle } from '../../lib/project'
import type { Project } from '../../types/content'

/** Grid tile for /projects. The whole tile is one link; the thumbnail only renders if an image exists. */
export function ProjectTile({ project }: { project: Project }) {
  const { image, alt } = project.preview

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex h-full flex-col border border-rule transition-colors duration-300 hover:border-ink/40"
    >
      {image && (
        <div className="aspect-16/10 overflow-hidden border-b border-rule bg-paper">
          <img
            src={image}
            alt={alt ?? ''}
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="annotation">
          <ContentText value={project.category} />
        </p>
        <h2 className="text-title mt-1.5 text-ink">
          <ContentText value={projectCardTitle(project)} />
        </h2>
        {project.cardSubtitle && (
          <p className="mt-1 font-serif text-xl text-muted-deep">{project.cardSubtitle}</p>
        )}
        <p className="mt-3 text-body text-ink/80">
          <ContentText value={project.summary} />
        </p>
        {(project.featuredTechnologies ?? project.technologies) && (
          <p className="annotation mt-4">
            {(project.featuredTechnologies ?? project.technologies)?.join(' · ')}
          </p>
        )}

        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-ui font-medium text-muted-deep transition-colors duration-300 group-hover:text-crimson">
          View project
          <ArrowRight
            size={14}
            strokeWidth={1.75}
            aria-hidden="true"
            className="transition-transform duration-300 ease-editorial group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  )
}
