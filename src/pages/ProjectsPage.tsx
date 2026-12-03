import { Container } from '../components/ui/Container'
import { Reveal } from '../components/ui/Reveal'
import { projects } from '../data/projects'
import { ProjectTile } from '../features/projects/ProjectTile'

export function ProjectsPage() {
  return (
    <>
      <title>Projects — Vincent Grassi</title>
      <Container className="py-section md:py-section-lg">
        <h1 className="text-page text-ink">Projects</h1>

        <Reveal immediate className="mt-block">
          <ul className="grid gap-x-gutter gap-y-10 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.slug}>
                <ProjectTile project={project} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </>
  )
}
