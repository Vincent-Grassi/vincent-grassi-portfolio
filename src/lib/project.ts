import type { Content, Project } from '../types/content'

export const projectCardTitle = (project: Project): Content =>
  project.shortTitle ?? project.title