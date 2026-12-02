import { experience } from '../../data/experience'
import { ContentText } from '../../components/ui/ContentText'
import { Reveal } from '../../components/ui/Reveal'
import { Section, SectionHeading } from '../../components/ui/Section'
import { TextLink } from '../../components/ui/TextLink'

export function ExperiencePreview() {
  return (
    <Section id="experience">
      <div className="grid gap-x-gutter gap-y-6 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-3 lg:col-span-4">
          <SectionHeading id="experience">Experience</SectionHeading>
          <TextLink to="/experience">Full experience</TextLink>
        </div>

        <Reveal className="lg:col-span-7 lg:col-start-6">
          <ol className="border-b border-rule">
            {experience.map((entry) => (
              <li
                key={entry.id}
                className="grid gap-x-gutter gap-y-1 border-t border-rule py-5 sm:grid-cols-[8rem_1fr]"
              >
                <p className="annotation pt-1">
                  <ContentText value={entry.dates} />
                </p>
                <div>
                  <h3 className="text-title text-ink">
                    <ContentText value={entry.position} />
                  </h3>
                  <p className="mt-1 text-body text-muted-deep">
                    <ContentText value={entry.company} />
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  )
}
