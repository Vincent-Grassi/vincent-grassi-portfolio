import { useParams } from 'react-router'
import { experience } from '../data/experience'
import { ExperienceDetail } from '../features/experience/ExperienceDetail'
import { NotFoundPage } from './NotFoundPage'

export function ExperienceDetailPage() {
  const { slug } = useParams()
  const entry = experience.find((item) => item.slug === slug)

  if (!entry) return <NotFoundPage />

  return (
    <>
      <title>{`${entry.company} — Vincent Grassi`}</title>
      <ExperienceDetail entry={entry} />
    </>
  )
}
