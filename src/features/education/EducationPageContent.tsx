import type { ReactNode } from 'react'
import { GraduationCap } from 'lucide-react'
import { education } from '../../data/education'
import { Container } from '../../components/ui/Container'
import { Reveal } from '../../components/ui/Reveal'
import { StatHighlight } from '../../components/ui/StatHighlight'
import { ExternalTextLink, TextLink } from '../../components/ui/TextLink'

function Section({
  title,
  children,
  subdued,
}: {
  title: string
  children: ReactNode
  /** Smaller heading for secondary bands (e.g. high school). */
  subdued?: boolean
}) {
  return (
    <section className="border-t border-rule pt-8">
      <h2 className={subdued ? 'text-title text-ink' : 'text-headline text-ink'}>{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

function InstitutionMark() {
  return (
    <div className="flex size-20 shrink-0 items-center justify-center border border-rule bg-paper sm:size-24">
      {education.logo ? (
        <img
          src={education.logo}
          alt=""
          className="max-h-[70%] max-w-[70%] object-contain"
        />
      ) : (
        <GraduationCap size={22} strokeWidth={1.5} className="text-muted" aria-hidden="true" />
      )}
    </div>
  )
}

function credentialLines() {
  const { gpa, expectedGraduation, credentials } = education
  return [
    `Cumulative GPA: ${gpa.value} / ${gpa.scale}`,
    ...credentials,
    `Expected Graduation: ${expectedGraduation}`,
  ]
}

export function EducationPageContent() {
  const creds = credentialLines()

  return (
    <Container className="py-section md:py-section-lg">
      <h1 className="text-page text-ink">Education</h1>

      <Reveal immediate className="mt-block">
        <div className="flex flex-col gap-6 border-t border-rule pt-8 sm:flex-row sm:items-start sm:gap-8">
          <InstitutionMark />
          <div className="min-w-0 max-w-2xl">
            <h2 className="text-headline text-ink">{education.institution}</h2>
            <p className="mt-2 font-serif text-xl text-ink">{education.degree}</p>
            <p className="mt-1 text-body text-muted-deep">Minor in {education.minor}</p>
            <p className="annotation mt-4">
              {education.location}
              <span aria-hidden="true"> | </span>
              Expected Graduation: {education.expectedGraduation}
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-x-gutter gap-y-6 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-1 lg:col-span-4">
            <StatHighlight
              value={`${education.gpa.value} / ${education.gpa.scale}`}
              label="Cumulative GPA"
            />
          </div>
          <ul className="flex flex-col justify-center gap-2 sm:col-span-1 lg:col-span-8">
            {creds.slice(1).map((line) => (
              <li key={line} className="text-body text-ink/80">
                {line}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 max-w-prose">
          <h3 className="text-title text-ink">{education.journeyTitle}</h3>
          <div className="mt-4 flex flex-col gap-4">
            {education.journey.map((paragraph) => (
              <p key={paragraph} className="text-body text-ink/80">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-block">
        <Section title="Academic Interests & Coursework">
          <div className="flex flex-col gap-8">
            {education.featuredCourses.map((course) => (
              <article
                key={course.title}
                className="border-l-2 border-crimson pl-5 sm:pl-6"
              >
                <h3 className="font-serif text-xl text-ink">{course.title}</h3>
                {course.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 max-w-prose text-body text-ink/80">
                    {paragraph}
                  </p>
                ))}
                {course.projectLink && (
                  <TextLink to={course.projectLink.to} className="mt-4 inline-flex">
                    {course.projectLink.label}
                  </TextLink>
                )}
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-8 border-t border-rule pt-8 md:grid-cols-3">
            {education.courseCategories.map((category) => (
              <div key={category.title}>
                <h3 className="annotation">{category.title}</h3>
                <ul className="mt-3 space-y-1.5 text-body text-ink/80">
                  {category.courses.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      </Reveal>

      <Reveal className="mt-block">
        <Section title="Major Academic Projects">
          <p className="max-w-prose text-body text-ink/80">
            {education.academicProjectsIntro}
          </p>
          <ul className="mt-8 flex flex-col gap-10">
            {education.academicProjects.map((project) => (
              <li
                key={project.title}
                className="grid gap-x-gutter gap-y-5 border-t border-rule pt-8 first:border-t-0 first:pt-0 lg:grid-cols-12"
              >
                {project.thumbnail && (
                  <div className="border border-rule bg-paper lg:col-span-4">
                    <img
                      src={project.thumbnail.src}
                      alt={project.thumbnail.alt}
                      width={project.thumbnail.width}
                      height={project.thumbnail.height}
                      loading="lazy"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                )}
                <div
                  className={
                    project.thumbnail ? 'lg:col-span-8' : 'lg:col-span-12'
                  }
                >
                  <p className="annotation">{project.program}</p>
                  <h3 className="text-title mt-1.5 text-ink">{project.title}</h3>
                  <p className="mt-1 text-ui font-medium text-muted-deep">
                    {project.context}
                  </p>
                  <p className="mt-3 max-w-prose text-body text-ink/80">
                    {project.summary}
                  </p>
                  {(project.projectLink || project.publicationLink) && (
                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                      {project.projectLink && (
                        <TextLink to={project.projectLink.to}>
                          {project.projectLink.label}
                        </TextLink>
                      )}
                      {project.publicationLink && (
                        <ExternalTextLink href={project.publicationLink.href}>
                          {project.publicationLink.label}
                        </ExternalTextLink>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Section>
      </Reveal>

      <Reveal className="mt-block">
        <Section title="Leadership & Campus Involvement">
          <ul className="flex flex-col gap-10">
            {education.leadership.map((entry) => (
              <li key={entry.organization}>
                <h3 className="text-title text-ink">{entry.organization}</h3>
                {entry.role && (
                  <p className="mt-1 font-serif text-xl text-muted-deep">{entry.role}</p>
                )}
                <div
                  className={`max-w-prose ${entry.compact ? 'mt-2' : 'mt-4 flex flex-col gap-4'}`}
                >
                  {entry.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-body text-ink/80">
                      {paragraph}
                    </p>
                  ))}
                </div>
                {entry.highlight && (
                  <div className="mt-6 max-w-sm">
                    <StatHighlight
                      value={entry.highlight.value}
                      label={entry.highlight.label}
                    />
                  </div>
                )}
                {entry.progression && (
                  <p className="annotation mt-4">{entry.progression}</p>
                )}
              </li>
            ))}
          </ul>
        </Section>
      </Reveal>

      <Reveal className="mt-block">
        <Section title="Early Engineering Experience" subdued>
          <div className="max-w-prose">
            <h3 className="font-serif text-xl text-ink">
              {education.earlyExperience.school}
            </h3>
            <p className="annotation mt-1">{education.earlyExperience.location}</p>
            <h4 className="mt-5 font-serif text-xl text-ink">
              {education.earlyExperience.organization}
            </h4>
            <p className="mt-1 text-ui font-medium text-ink">
              {education.earlyExperience.role}
            </p>
            <div className="mt-4 flex flex-col gap-4">
              {education.earlyExperience.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-body text-ink/80">
                  {paragraph}
                </p>
              ))}
            </div>
            {education.earlyExperience.highlights && (
              <dl className="mt-6 grid grid-cols-2 gap-x-gutter gap-y-4 sm:max-w-md">
                {education.earlyExperience.highlights.map((item) => (
                  <div key={item.label}>
                    <StatHighlight
                      compact
                      value={item.value}
                      label={item.label}
                    />
                  </div>
                ))}
              </dl>
            )}
            {education.earlyExperience.skills && (
              <p className="annotation mt-6">
                {education.earlyExperience.skills.join(' · ')}
              </p>
            )}
          </div>
        </Section>
      </Reveal>
    </Container>
  )
}