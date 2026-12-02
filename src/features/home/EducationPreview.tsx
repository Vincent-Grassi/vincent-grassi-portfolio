import { education } from '../../data/education'
import { ContentText } from '../../components/ui/ContentText'
import { Reveal } from '../../components/ui/Reveal'
import { Section, SectionHeading } from '../../components/ui/Section'
import { TextLink } from '../../components/ui/TextLink'

/** Logo slot: shows the real logo once `education.logo` is set, otherwise a labelled placeholder. */
function LogoSlot() {
  return (
    <div
      className="flex aspect-square w-24 shrink-0 items-center justify-center border border-dashed border-muted bg-ivory p-3 text-center sm:w-28"
      role={education.logo ? undefined : 'img'}
      aria-label={education.logo ? undefined : `${education.shortName} logo placeholder`}
    >
      {education.logo ? (
        <img
          src={education.logo}
          alt={`${education.institution} logo`}
          className="max-h-full max-w-full object-contain"
        />
      ) : (
        <span className="annotation">
          [{education.shortName} logo]
        </span>
      )}
    </div>
  )
}

export function EducationPreview() {
  return (
    <Section id="education" tone="paper">
      <div className="grid gap-x-gutter gap-y-6 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-3 lg:col-span-4">
          <SectionHeading id="education">Education</SectionHeading>
          <TextLink to="/education">Full education</TextLink>
        </div>

        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-8 lg:col-span-7 lg:col-start-6">
          <LogoSlot />
          <div>
            <h3 className="text-title text-ink">{education.institution}</h3>
            <p className="mt-2 text-body text-ink">
              {education.field}
            </p>
            <p className="text-body text-muted-deep">Minor in {education.minor}</p>
            <p className="annotation mt-4">
              <ContentText value={education.dates} />
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
