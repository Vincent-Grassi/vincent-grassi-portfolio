import { GraduationCap } from 'lucide-react'
import { education } from '../../data/education'
import { Reveal } from '../../components/ui/Reveal'
import { Section, SectionHeading } from '../../components/ui/Section'
import { TextLink } from '../../components/ui/TextLink'

function LogoSlot() {
  return (
    <div className="flex aspect-square w-24 shrink-0 items-center justify-center border border-rule bg-ivory sm:w-28">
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
            <p className="mt-2 text-body text-ink">{education.degreeShort}</p>
            <p className="text-body text-muted-deep">Minor in {education.minor}</p>
            <p className="annotation mt-4">
              Expected Graduation: {education.expectedGraduation}
            </p>
            <p className="annotation mt-1">
              GPA: {education.gpa.value} / {education.gpa.scale}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}