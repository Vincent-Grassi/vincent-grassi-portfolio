import { Link } from 'react-router'
import { ArrowUpRight, Building2 } from 'lucide-react'
import { featuredExperience } from '../../data/experience'
import { Reveal } from '../../components/ui/Reveal'
import { Section, SectionHeading } from '../../components/ui/Section'
import { TextLink } from '../../components/ui/TextLink'
import type { Experience } from '../../types/content'

function CompanyMark({ entry }: { entry: Experience }) {
  return (
    <div className="flex aspect-square w-20 shrink-0 items-center justify-center border border-rule bg-paper sm:w-24">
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
  )
}

function ExperienceCard({ entry }: { entry: Experience }) {
  return (
    <div className="group relative flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-8 lg:grid lg:grid-cols-12 lg:gap-x-gutter">
      <div className="lg:col-span-2">
        <CompanyMark entry={entry} />
      </div>
      <div className="flex min-w-0 flex-col justify-end lg:col-span-8 lg:col-start-4">
        <p className="annotation">
          {entry.dates}
          {entry.location && (
            <>
              <span aria-hidden="true"> · </span>
              {entry.location}
            </>
          )}
        </p>
        <h3 className="text-title mt-1.5 text-ink">
          <Link
            to={`/experience/${entry.slug}`}
            className="inline-flex items-start gap-2 after:absolute after:inset-0"
          >
            {entry.company}
            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              aria-hidden="true"
              className="mt-0.5 shrink-0 -translate-x-1 translate-y-1 text-crimson opacity-0 transition duration-300 ease-editorial group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
            />
          </Link>
        </h3>
        <p className="mt-1 text-ui font-medium text-ink">{entry.position}</p>
        <p className="mt-3 max-w-xl text-body text-ink/80">{entry.summary}</p>
        {entry.featuredTechnologies && (
          <p className="annotation mt-4">
            {entry.featuredTechnologies.join(' · ')}
          </p>
        )}
      </div>
    </div>
  )
}

export function ExperiencePreview() {
  return (
    <Section id="experience">
      <div className="flex flex-wrap items-end justify-between gap-x-gutter gap-y-4">
        <SectionHeading id="experience">Experience</SectionHeading>
        <TextLink to="/experience">Full experience</TextLink>
      </div>

      <div className="mt-block flex flex-col gap-12">
        {featuredExperience.map((entry, index) => (
          <Reveal key={entry.slug} delay={index * 0.05}>
            <ExperienceCard entry={entry} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
