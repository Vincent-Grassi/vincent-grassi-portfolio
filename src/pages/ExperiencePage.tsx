import { Container } from '../components/ui/Container'
import { Reveal } from '../components/ui/Reveal'
import { experience } from '../data/experience'
import { ExperienceTile } from '../features/experience/ExperienceTile'

export function ExperiencePage() {
  return (
    <>
      <title>Experience — Vincent Grassi</title>
      <Container className="py-section md:py-section-lg">
        <h1 className="text-page text-ink">Experience</h1>

        <Reveal immediate className="mt-block">
          <ul className="flex flex-col gap-10">
            {experience.map((entry) => (
              <li key={entry.slug}>
                <ExperienceTile entry={entry} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </>
  )
}
