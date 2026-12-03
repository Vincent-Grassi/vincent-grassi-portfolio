import { useParams } from 'react-router'
import { projects } from '../data/projects'
import { ProjectDetail } from '../features/projects/ProjectDetail'
import { isPlaceholder } from '../types/content'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((p) => p.slug === slug)

  if (!project) return <NotFoundPage />

  const title = isPlaceholder(project.title) ? 'Project' : project.title

  return (
    <>
      <title>{`${title} — Vincent Grassi`}</title>
      <ProjectDetail project={project} />
    </>
  )
}
