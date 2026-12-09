import { Route, Routes } from 'react-router'
import { MotionConfig } from 'motion/react'
import { Layout } from './components/layout/Layout'
import { EducationPage } from './pages/EducationPage'
import { ExperienceDetailPage } from './pages/ExperienceDetailPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { ProjectsPage } from './pages/ProjectsPage'

function App() {
  return (
    // Respect the user's OS-level reduced-motion setting for all Motion animations.
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:slug" element={<ProjectDetailPage />} />
          <Route path="experience" element={<ExperiencePage />} />
          <Route path="experience/:slug" element={<ExperienceDetailPage />} />
          <Route path="education" element={<EducationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </MotionConfig>
  )
}

export default App
