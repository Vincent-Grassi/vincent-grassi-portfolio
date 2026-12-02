import { EducationPreview } from '../features/home/EducationPreview'
import { ExperiencePreview } from '../features/home/ExperiencePreview'
import { Hero } from '../features/home/Hero'
import { SelectedProjects } from '../features/home/SelectedProjects'

export function HomePage() {
  return (
    <>
      <title>Vincent Grassi — Software Engineering, AI, and Financial Technology</title>
      <Hero />
      <SelectedProjects />
      <ExperiencePreview />
      <EducationPreview />
    </>
  )
}
