import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { Container } from '../../components/ui/Container'
import { Reveal } from '../../components/ui/Reveal'
import type {
  Experience,
  ExperienceHighlight,
  ExperienceImage,
  ExperienceWork,
} from '../../types/content'

function DetailSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="border-t border-rule pt-6 first:border-t-0 first:pt-0">
      <h2 className="text-headline text-ink">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function Figure({
  image,
  className,
}: {
  image: ExperienceImage
  className?: string
}) {
  return (
    <figure className={className}>
      <img
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading="lazy"
        className="h-auto w-full border border-rule"
      />
      {image.caption && (
        <figcaption className="annotation mt-2 max-w-prose">{image.caption}</figcaption>
      )}
    </figure>
  )
}

function Highlight({ highlight }: { highlight: ExperienceHighlight }) {
  return (
    <div className="border-y border-rule py-5">
      <p className="font-serif text-page leading-none tracking-tight text-ink">
        {highlight.value}
      </p>
      <p className="annotation mt-3 max-w-prose">{highlight.label}</p>
    </div>
  )
}

function TechLine({ items }: { items: readonly string[] }) {
  return <p className="annotation">{items.join(' · ')}</p>
}

function WorkBlock({
  work,
  titleAsSection,
}: {
  work: ExperienceWork
  /** When true, the section heading is rendered outside this block. */
  titleAsSection?: boolean
}) {
  const hasFigure = Boolean(work.figures?.length)

  return (
    <article className="flex flex-col gap-5">
      {!titleAsSection && <h3 className="text-title text-ink">{work.title}</h3>}

      <div
        className={
          hasFigure
            ? 'grid gap-x-gutter gap-y-6 md:grid-cols-12 md:items-start'
            : undefined
        }
      >
        <div
          className={`flex max-w-prose flex-col gap-4 ${hasFigure ? 'md:col-span-7' : ''}`}
        >
          {work.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body text-ink/80">
              {paragraph}
            </p>
          ))}
        </div>

        {hasFigure && work.figures && (
          <div className="md:col-span-5">
            {work.figures.map((image) => (
              <Figure key={image.src} image={image} />
            ))}
          </div>
        )}
      </div>

      {work.highlight && <Highlight highlight={work.highlight} />}
      {work.technologies && <TechLine items={work.technologies} />}
    </article>
  )
}

/**
 * Reusable experience case-study template. Driven entirely by `Experience` data so
 * additional companies only need a new entry in `src/data/experience.ts`.
 */
export function ExperienceDetail({ entry }: { entry: Experience }) {
  return (
    <Container className="py-section md:py-section-lg">
      <Link
        to="/experience"
        className="group/back inline-flex items-center gap-2 text-ui font-medium text-muted-deep transition-colors duration-300 hover:text-crimson"
      >
        <ArrowLeft
          size={14}
          strokeWidth={1.75}
          aria-hidden="true"
          className="transition-transform duration-300 ease-editorial group-hover/back:-translate-x-1"
        />
        Back to Experience
      </Link>

      <Reveal immediate className="mt-8">
        <header className="max-w-2xl">
          <p className="annotation">
            {entry.dates}
            {entry.location && (
              <>
                <span aria-hidden="true"> | </span>
                {entry.location}
              </>
            )}
          </p>
          <h1 className="text-page mt-2 text-ink">{entry.company}</h1>
          <p className="mt-2 font-serif text-xl text-muted-deep">{entry.position}</p>
        </header>
      </Reveal>

      <div className="mt-block flex flex-col gap-10 border-t border-rule pt-8">
        <DetailSection title="Overview">
          <div className="flex max-w-prose flex-col gap-4">
            {entry.overview.split('\n\n').map((paragraph) => (
              <p key={paragraph} className="text-body text-ink/80">
                {paragraph}
              </p>
            ))}
          </div>
        </DetailSection>

        {entry.works?.map((work) => (
          <DetailSection key={work.title} title={work.title}>
            <WorkBlock work={work} titleAsSection />
          </DetailSection>
        ))}

        {entry.seasons?.map((season) => (
          <DetailSection key={season.label} title={season.label}>
            <div className="flex flex-col gap-12">
              {season.works.map((work) => (
                <WorkBlock key={work.title} work={work} />
              ))}
            </div>
          </DetailSection>
        ))}

        {entry.closingFigures && entry.closingFigures.length > 0 && (
          <div className="border-t border-rule pt-8">
            <div className="max-w-sm">
              {entry.closingFigures.map((image) => (
                <Figure key={image.src} image={image} />
              ))}
            </div>
          </div>
        )}
      </div>
    </Container>
  )
}
