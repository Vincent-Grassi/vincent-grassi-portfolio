import { Link } from 'react-router'
import { ArrowRight, Building2 } from 'lucide-react'
import type { Experience } from '../../types/content'

/** Index-page tile for one company. Whole surface is clickable. */
export function ExperienceTile({ entry }: { entry: Experience }) {
  return (
    <Link
      to={`/experience/${entry.slug}`}
      className="group relative flex flex-col gap-5 border-t border-rule pt-6 sm:flex-row sm:items-start sm:gap-8"
    >
      <div className="flex size-20 shrink-0 items-center justify-center border border-rule bg-paper sm:size-24">
        {entry.logo ? (
          <img
            src={entry.logo}
            alt=""
            className="max-h-[70%] max-w-[70%] object-contain"
          />
        ) : (
          <Building2 size={22} strokeWidth={1.5} className="text-muted" aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="annotation">
          {entry.dates}
          {entry.location && (
            <>
              <span aria-hidden="true"> · </span>
              {entry.location}
            </>
          )}
        </p>
        <h2 className="text-title mt-1.5 text-ink">{entry.company}</h2>
        <p className="mt-1 text-ui font-medium text-ink">{entry.position}</p>
        <p className="mt-3 max-w-prose text-body text-ink/80">{entry.summary}</p>
        {entry.featuredTechnologies && (
          <p className="annotation mt-4">{entry.featuredTechnologies.join(' · ')}</p>
        )}
        <p className="mt-4 inline-flex items-center gap-1.5 text-ui font-medium text-ink transition-colors duration-300 group-hover:text-crimson">
          View experience
          <ArrowRight
            size={14}
            strokeWidth={1.75}
            aria-hidden="true"
            className="transition-transform duration-300 ease-editorial group-hover:translate-x-1"
          />
        </p>
      </div>
    </Link>
  )
}
