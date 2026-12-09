import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'
import { ContentText } from '../../components/ui/ContentText'
import { Container } from '../../components/ui/Container'
import { Reveal } from '../../components/ui/Reveal'
import { ExternalTextLink } from '../../components/ui/TextLink'
import type { Content, Project, ProjectImage, ProjectSection } from '../../types/content'
import { ProjectFlowDiagram } from './ProjectFlowDiagram'
import { ProjectVideo } from './ProjectVideo'

function OverviewText({ overview }: { overview: Content }) {
  if (typeof overview === 'string' && overview.includes('\n\n')) {
    return (
      <div className="flex max-w-prose flex-col gap-4">
        {overview.split('\n\n').map((paragraph) => (
          <p key={paragraph} className="text-body text-ink/80">
            {paragraph}
          </p>
        ))}
      </div>
    )
  }

  return (
    <p className="max-w-prose text-body text-ink/80">
      <ContentText value={overview} />
    </p>
  )
}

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

/** Figure with reserved space (width/height) so aspect ratio is preserved and layout doesn't shift. */
function Figure({ image }: { image: ProjectImage }) {
  return (
    <figure>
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

function Figures({ images }: { images: readonly ProjectImage[] }) {
  return (
    <div className="flex flex-col gap-8">
      {images.map((image) => (
        <Figure key={image.src} image={image} />
      ))}
    </div>
  )
}

function FigureGallery({
  images,
  caption,
}: {
  images: readonly ProjectImage[]
  caption?: string
}) {
  return (
    <figure>
      <div className="grid gap-4 sm:grid-cols-2">
        {images.map((image) => (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            className="h-auto w-full border border-rule"
          />
        ))}
      </div>
      {caption && <figcaption className="annotation mt-2 max-w-prose">{caption}</figcaption>}
    </figure>
  )
}

function ProjectSectionContent({ section }: { section: ProjectSection }) {
  const hasAside = Boolean(section.figuresAside && section.figures?.length)
  const hasFiguresBelow = Boolean(section.figures?.length) && !section.figuresAside
  const hasText = Boolean(section.paragraphs?.length)
  const spacer = hasText || hasAside || hasFiguresBelow

  return (
    <>
      {hasText &&
        (hasAside ? (
          <div className="grid gap-x-gutter gap-y-6 md:grid-cols-12 md:items-start">
            <div className="flex max-w-prose flex-col gap-4 md:col-span-7">
              {section.paragraphs!.map((paragraph) => (
                <p key={paragraph} className="text-body text-ink/80">
                  {paragraph}
                </p>
              ))}
            </div>
            {section.figures && (
              <div className="md:col-span-5">
                <Figures images={section.figures} />
              </div>
            )}
          </div>
        ) : (
          <div className="flex max-w-prose flex-col gap-4">
            {section.paragraphs!.map((paragraph) => (
              <p key={paragraph} className="text-body text-ink/80">
                {paragraph}
              </p>
            ))}
          </div>
        ))}

      {hasFiguresBelow && section.figures && (
        <div className={hasText ? 'mt-6' : undefined}>
          <Figures images={section.figures} />
        </div>
      )}

      {section.imageGallery && (
        <div className={spacer ? 'mt-6' : undefined}>
          <FigureGallery
            images={section.imageGallery.images}
            caption={section.imageGallery.caption}
          />
        </div>
      )}

      {section.flowDiagram && (
        <div className={spacer || section.imageGallery ? 'mt-6' : undefined}>
          <ProjectFlowDiagram diagram={section.flowDiagram} />
        </div>
      )}

      {section.note && <p className="annotation mt-4 max-w-prose">{section.note}</p>}
    </>
  )
}

function MetricList({
  metrics,
}: {
  metrics: NonNullable<NonNullable<Project['results']>['metrics']>
}) {
  return (
    <dl className="grid grid-cols-2 gap-x-gutter gap-y-6 border-t border-rule pt-5 sm:grid-cols-4">
      {metrics.map(({ value, label }) => (
        <div key={label} className="flex flex-col-reverse justify-end gap-1">
          <dt className="annotation">{label}</dt>
          <dd className="font-serif text-headline text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function ResultsTable({
  table,
}: {
  table: NonNullable<NonNullable<Project['results']>['table']>
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[34rem] border-collapse text-ui tabular-nums">
        <caption className="annotation caption-bottom pt-3 text-left">
          {table.caption}
        </caption>
        <thead>
          <tr className="border-y border-rule">
            {table.columns.map((column, i) => (
              <th
                key={column}
                scope="col"
                className={`annotation py-2 font-normal ${i === 0 ? 'text-left' : 'text-right'}`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr
              key={row[0]}
              className={`border-b border-rule ${r === table.highlightRow ? 'font-medium text-ink' : 'text-ink/80'}`}
            >
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={cell} scope="row" className="py-2.5 text-left font-[inherit]">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="py-2.5 text-right">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Contribution rows: serif label beside its description, separated by thin rules. */
function ContributionList({
  items,
}: {
  items: NonNullable<Project['contributions']>
}) {
  return (
    <ul className="border-b border-rule">
      {items.map(({ label, text }) => (
        <li
          key={label}
          className="grid gap-x-gutter gap-y-1 border-t border-rule py-4 sm:grid-cols-[12rem_1fr]"
        >
          <h3 className="font-serif text-xl leading-tight text-ink">{label}</h3>
          <p className="text-body text-ink/80">{text}</p>
        </li>
      ))}
    </ul>
  )
}

function RuledList({ items }: { items: readonly string[] }) {
  return (
    <ul className="border-b border-rule">
      {items.map((item) => (
        <li
          key={item}
          className="border-t border-rule py-3 text-body text-ink/80"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

/**
 * Reusable project detail template. Every section is driven by `Project` data and
 * only renders when that data exists, so new projects need no new components.
 */
export function ProjectDetail({ project }: { project: Project }) {
  const {
    overview,
    video,
    screenshots,
    contributions,
    sections,
    results,
    implementation,
    features,
    architecture,
    technologies,
    github,
    publication,
  } = project

  return (
    <Container className="py-section md:py-section-lg">
      <Link
        to="/projects"
        className="group/back inline-flex items-center gap-2 text-ui font-medium text-muted-deep transition-colors duration-300 hover:text-crimson"
      >
        <ArrowLeft
          size={14}
          strokeWidth={1.75}
          aria-hidden="true"
          className="transition-transform duration-300 ease-editorial group-hover/back:-translate-x-1"
        />
        Back to Projects
      </Link>

      <Reveal immediate className="mt-8">
        <header className="max-w-2xl">
          <p className="annotation">
            <ContentText value={project.category} />
            <span aria-hidden="true"> · </span>
            <ContentText value={project.year} />
          </p>
          <h1 className="text-page mt-2 text-ink">
            <ContentText value={project.title} />
          </h1>
          {project.subtitle && (
            <p className="mt-2 font-serif text-xl text-muted-deep">{project.subtitle}</p>
          )}
          {project.schedule && (
            <dl className="mt-4 flex flex-col gap-3">
              {project.schedule.map((entry) => (
                <div key={entry.label}>
                  <dt className="annotation">{entry.label}</dt>
                  <dd className="mt-1 text-ui text-ink">{entry.dates}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="mt-4 text-body text-ink/80">
            <ContentText value={project.summary} />
          </p>
        </header>
      </Reveal>

      <div className="mt-block grid grid-cols-1 gap-x-gutter gap-y-10 border-t border-rule pt-8 lg:grid-cols-12">
        {/* Facts: stack, repository, in a narrow left column. */}
        <aside className="flex flex-col gap-6 lg:col-span-3">
          {project.role && (
            <div>
              <h2 className="annotation">Role</h2>
              <p className="mt-2 text-body text-ink">{project.role}</p>
            </div>
          )}
          {project.context && (
            <div>
              <h2 className="annotation">Context</h2>
              <p className="mt-2 text-body text-ink">{project.context}</p>
            </div>
          )}
          {project.projectType && (
            <div>
              <h2 className="annotation">Type</h2>
              <p className="mt-2 text-body text-ink">{project.projectType}</p>
            </div>
          )}
          {technologies && (
            <div>
              <h2 className="annotation">Technology stack</h2>
              <ul className="mt-2 text-body text-ink">
                {technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          )}
          {github && (
            <div>
              <h2 className="annotation">Repository</h2>
              <ExternalTextLink href={github} className="mt-2">
                GitHub
              </ExternalTextLink>
            </div>
          )}
          {publication && (
            <div>
              <h2 className="annotation">Published research</h2>
              <ExternalTextLink href={publication.href} className="mt-2">
                {publication.label}
              </ExternalTextLink>
            </div>
          )}
        </aside>

        <div className="flex flex-col gap-10 lg:col-span-8 lg:col-start-5">
          {(overview || video || screenshots) && (
            <DetailSection
              title={video ? 'Project Overview & Demonstration' : 'Project Overview'}
            >
              {overview && (
                <OverviewText overview={overview} />
              )}
              {video && (
                <div className={overview ? 'mt-6' : undefined}>
                  <ProjectVideo video={video} />
                </div>
              )}
              {screenshots && (
                <div
                  className={`mt-6 grid gap-6 ${screenshots.length > 1 ? 'sm:grid-cols-2' : ''}`}
                >
                  {screenshots.map((shot) => (
                    <figure key={shot.src}>
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        loading="lazy"
                        className="h-auto w-full border border-rule"
                      />
                      {shot.caption && (
                        <figcaption className="annotation mt-2">
                          {shot.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              )}
            </DetailSection>
          )}

          {sections?.map((section) => (
            <DetailSection key={section.title} title={section.title}>
              <ProjectSectionContent section={section} />
            </DetailSection>
          ))}

          {publication && (
            <DetailSection title="Published Research">
              {publication.summary && (
                <p className="max-w-prose text-body text-ink/80">{publication.summary}</p>
              )}
              <ExternalTextLink
                href={publication.href}
                className={publication.summary ? 'mt-5 inline-flex' : 'inline-flex'}
              >
                {publication.label}
              </ExternalTextLink>
            </DetailSection>
          )}

          {contributions && (
            <DetailSection title="My Contributions">
              {project.contributionsIntro && (
                <p className="mb-5 max-w-prose text-body text-ink/80">
                  {project.contributionsIntro}
                </p>
              )}
              <ContributionList items={contributions} />
            </DetailSection>
          )}

          {implementation && (
            <DetailSection title={project.implementationTitle ?? 'Technical Implementation'}>
              <RuledList items={implementation} />
            </DetailSection>
          )}

          {features && (
            <DetailSection
              title={contributions ? 'Key Application Features' : 'Key Features'}
            >
              <RuledList items={features} />
              {project.featuresNote && (
                <p className="annotation mt-4 max-w-prose">{project.featuresNote}</p>
              )}
            </DetailSection>
          )}

          {results && (
            <DetailSection title="Key Results">
              <div className="flex flex-col gap-6">
                {results.metrics && <MetricList metrics={results.metrics} />}
                {results.summary && (
                  <p className="max-w-prose text-body text-ink/80">{results.summary}</p>
                )}
                {results.table && <ResultsTable table={results.table} />}
                {results.figures && <Figures images={results.figures} />}
              </div>
            </DetailSection>
          )}

          {project.limitations && (
            <DetailSection title="Limitations">
              <p className="max-w-prose text-body text-ink/80">{project.limitations}</p>
            </DetailSection>
          )}

          {architecture && (
            <DetailSection title="Technical Architecture">
              <div className="flex max-w-prose flex-col gap-4">
                {architecture.map((paragraph) => (
                  <p key={paragraph} className="text-body text-ink/80">
                    {paragraph}
                  </p>
                ))}
              </div>
            </DetailSection>
          )}
        </div>
      </div>
    </Container>
  )
}
