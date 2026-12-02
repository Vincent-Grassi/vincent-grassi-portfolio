import { todo, type Project } from '../types/content'

/**
 * PLACEHOLDER DATA — replace each entry with a real project.
 * The first three entries are shown as "Selected projects" on the homepage.
 * To use a real preview, set `preview.image` (and `preview.alt`).
 */
export const projects: readonly Project[] = [
  {
    slug: 'featured-project-one',
    title: todo('Featured project title'),
    summary: todo(
      'Two or three sentences on what it does, the problem it solves, and what you built.',
    ),
    category: todo('Category'),
    year: todo('Year'),
    preview: { kind: 'network' },
  },
  {
    slug: 'featured-project-two',
    title: todo('Project title'),
    summary: todo('One or two sentences describing the project and its outcome.'),
    category: todo('Category'),
    year: todo('Year'),
    preview: { kind: 'series' },
  },
  {
    slug: 'featured-project-three',
    title: todo('Project title'),
    summary: todo('One or two sentences describing the project and its outcome.'),
    category: todo('Category'),
    year: todo('Year'),
    preview: { kind: 'layers' },
  },
]

export const featuredProjects = projects.slice(0, 3)
